import { Body, Controller, Get, Post, Req, Res, UseGuards, UnauthorizedException } from "@nestjs/common";
import type { Response } from 'express';
import { TokenService } from "./token.service";
import { UserService } from "src/users/users.service";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";
import type { AuthenticatedRequest } from "src/common/interfaces/authenticated-request";
import { ApiBearerAuth, ApiResponse, ApiTags, ApiOperation, ApiProperty } from "@nestjs/swagger";
import { DbService } from "../db/db.service";
import { hashPassword } from "../util/hash/hash.util";
import { IsString, IsEmail, IsNotEmpty } from "class-validator";


@ApiTags("auth")
@Controller("auth")
export class AuthController {
    constructor(
        private readonly tokenService: TokenService,
        private readonly userService: UserService,
        private readonly dbService: DbService
    ){}

    @Post("login")
    @ApiOperation({ summary: 'Usuario inicia sesión para obtener access y refresh tokens.' })
    @ApiResponse({status: 201, description: 'Tokens generados correctamente.'})
    @ApiResponse({status: 401, description: 'Credenciales inálidas.'})
    async login(@Body() loginDto: {email:string, password:string}, @Res({ passthrough: true }) response: Response) {
        const user = await this.userService.validateUser(loginDto.email, loginDto.password);
        if (user) {
            const accessToken = await this.tokenService.generateAccessToken(user, "user");
            const refreshToken = await this.tokenService.generateRefreshToken(user, "user");
            
            // CONFIGURACIÓN SEGURA DE COOKIES HTTPONLY
            // Access token - vida corta (15 minutos)
            response.cookie('accessToken', accessToken, {
                httpOnly: true,     // Previene acceso desde JavaScript (XSS)
                secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
                sameSite: 'strict', // Protección CSRF
                maxAge: 15 * 60 * 1000, // 15 minutos
                path: '/',
            });

            // Refresh token - vida larga (7 días)
            response.cookie('refreshToken', refreshToken, {
                httpOnly: true,     // Previene acceso desde JavaScript (XSS)
                secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
                sameSite: 'strict', // Protección CSRF
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
                path: '/',
            });

            return { 
                message: 'Login exitoso',
                user: { id: user.id, email: user.email, name: user.name }
            };
        }
        throw new UnauthorizedException("Credenciales inválidas");
    }

    @Post("admin/login")
    @ApiOperation({ summary: 'El administrador inicia sesión para obtener access y refresh tokens.' })
    @ApiResponse({status: 201, description: 'Tokens generados correctamente.'})
    @ApiResponse({status: 401, description: 'Credenciales inválidas.'})
    async adminLogin(@Body() body: { email: string; password: string }, @Res({ passthrough: true }) response: Response) {
        const pool = this.dbService.getPool();
        const [rows] = await pool.query(
            'SELECT * FROM admins WHERE email = ?',
            [body.email]
        );
        const admin = (rows as any[])[0];
        
        if (!admin) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        const passwordHash = hashPassword(body.password, admin.salt);

        if (passwordHash !== admin.password_hash) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        const profile = {
            id: admin.id,
            email: admin.email,
            name: admin.name
        };

        const accessToken = await this.tokenService.generateAccessToken(profile, "admin");
        const refreshToken = await this.tokenService.generateRefreshToken(profile, "admin");

        // CONFIGURACIÓN SEGURA DE COOKIES HTTPONLY PARA ADMIN
        // Access token - vida corta (15 minutos)
        response.cookie('accessToken', accessToken, {
            httpOnly: true,     // Previene acceso desde JavaScript (XSS)
            secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
            sameSite: 'strict', // Protección CSRF
            maxAge: 15 * 60 * 1000, // 15 minutos
            path: '/',
        });

        // Refresh token - vida larga (7 días)
        response.cookie('refreshToken', refreshToken, {
            httpOnly: true,     // Previene acceso desde JavaScript (XSS)
            secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
            sameSite: 'strict', // Protección CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
            path: '/',
        });

        return {
            message: 'Login de administrador exitoso',
            profile
        };
    }

    @Post("refresh")
    @ApiOperation({ summary: 'Refresh access and refresh tokens.' })
    @ApiResponse({status: 201, description: 'Tokens refreshed successfully.'})
    @ApiResponse({status: 401, description: 'Invalid refresh token.'})
    async refresh(@Body() refreshDto: { token?: string }, @Req() req: any, @Res({ passthrough: true }) response: Response) {
        // Intentar obtener el refresh token de las cookies primero, luego del body
        const refreshToken = req.cookies?.refreshToken || refreshDto.token;
        
        if (!refreshToken) {
            throw new UnauthorizedException("Refresh token requerido");
        }
        
        const payload = await this.tokenService.verifyRefreshToken(refreshToken);
        if (payload) {
            let profile;
            if (payload.role === "admin") {
                const pool = this.dbService.getPool();
                const [rows] = await pool.query(
                    'SELECT * FROM admins WHERE id = ?',
                    [payload.sub]
                );
                const admin = (rows as any[])[0];
                if (!admin) throw new UnauthorizedException("Admin no encontrado");
                profile = {
                    id: admin.id,
                    email: admin.email,
                    name: admin.name
                };
            } else {
                profile = await this.userService.findById(Number(payload.sub));
                if (!profile) throw new UnauthorizedException("Usuario no encontrado");
            }
            const newAccessToken = await this.tokenService.generateAccessToken(profile, payload.role);
            
            // Actualizar el access token en la cookie HttpOnly
            response.cookie('accessToken', newAccessToken, {
                httpOnly: true,     // Previene acceso desde JavaScript (XSS)
                secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
                sameSite: 'strict', // Protección CSRF
                maxAge: 15 * 60 * 1000, // 15 minutos
                path: '/',
            });
            
            return { 
                message: 'Token renovado exitosamente',
                user: profile 
            };
        }
        throw new UnauthorizedException("Refresh token inválido");
    }


    @Post("logout")
    @ApiOperation({ summary: 'Cierra la sesión del usuario y limpia las cookies.' })
    @ApiResponse({status: 200, description: 'Logout exitoso.'})
    async logout(@Res({ passthrough: true }) response: Response) {
        // Limpiar cookies HttpOnly de forma segura
        response.clearCookie('accessToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/',
        });
        
        response.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/',
        });
        
        return { message: 'Logout exitoso' };
    }

    @Get("profile")
    @ApiOperation({ summary: 'Obtiene el perfil del usuario autenticado.' })
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiResponse({status: 201, description: 'User profile retrieved successfully.'})
    @ApiResponse({status: 401, description: 'El token es invalido o no se envio.'})
    getProfile(@Req() req: AuthenticatedRequest) {
        return { profile: req.user.profile, role: req.user.role };
    }
}