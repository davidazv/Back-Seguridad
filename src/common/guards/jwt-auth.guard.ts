import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { TokenService } from "src/auth/token.service";
import { AuthenticatedRequest } from "../interfaces/authenticated-request";
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private readonly tokenService: TokenService) {}

    async canActivate(ctx: ExecutionContext): Promise<boolean> {
        const req = ctx.switchToHttp().getRequest<Request & { cookies?: any }>();
        
        // Intentar obtener token de las cookies HttpOnly primero, luego del header Authorization
        let token: string | undefined;
        
        // 1. Prioridad a las cookies HttpOnly (más seguro)
        if (req.cookies?.accessToken) {
            token = req.cookies.accessToken;
        } else {
            // 2. Fallback al header Authorization (para compatibilidad)
            const auth = req.headers.authorization ?? "";
            const [scheme, headerToken] = auth.split(" ");
            if (scheme === "Bearer" && headerToken) {
                token = headerToken;
            }
        }
        
        if (!token) {
            throw new UnauthorizedException("Token de acceso requerido");
        }
        
        try {
            const payload = await this.tokenService.verifyAccessToken(token);
            (req as AuthenticatedRequest).user = {
                userId: payload.sub,
                profile: payload.profile,
                role: payload.role ?? "user",
                raw: payload
            };
            return true;
        } catch {
            throw new UnauthorizedException("Token inválido");
        }
    }
}