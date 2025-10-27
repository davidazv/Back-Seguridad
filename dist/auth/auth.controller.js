"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const token_service_1 = require("./token.service");
const users_service_1 = require("../users/users.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
const db_service_1 = require("../db/db.service");
const hash_util_1 = require("../util/hash/hash.util");
let AuthController = class AuthController {
    tokenService;
    userService;
    dbService;
    constructor(tokenService, userService, dbService) {
        this.tokenService = tokenService;
        this.userService = userService;
        this.dbService = dbService;
    }
    async login(loginDto, response) {
        const user = await this.userService.validateUser(loginDto.email, loginDto.password);
        if (user) {
            const accessToken = await this.tokenService.generateAccessToken(user, "user");
            const refreshToken = await this.tokenService.generateRefreshToken(user, "user");
            response.cookie('accessToken', accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 15 * 60 * 1000,
                path: '/',
            });
            response.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
                path: '/',
            });
            return {
                message: 'Login exitoso',
                user: { id: user.id, email: user.email, name: user.name }
            };
        }
        throw new common_1.UnauthorizedException("Credenciales inválidas");
    }
    async adminLogin(body, response) {
        const pool = this.dbService.getPool();
        const [rows] = await pool.query('SELECT * FROM admins WHERE email = ?', [body.email]);
        const admin = rows[0];
        if (!admin) {
            throw new common_1.UnauthorizedException('Credenciales inválidas');
        }
        const passwordHash = (0, hash_util_1.hashPassword)(body.password, admin.salt);
        if (passwordHash !== admin.password_hash) {
            throw new common_1.UnauthorizedException('Credenciales inválidas');
        }
        const profile = {
            id: admin.id,
            email: admin.email,
            name: admin.name
        };
        const accessToken = await this.tokenService.generateAccessToken(profile, "admin");
        const refreshToken = await this.tokenService.generateRefreshToken(profile, "admin");
        response.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });
        response.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/',
        });
        return {
            message: 'Login de administrador exitoso',
            profile
        };
    }
    async refresh(refreshDto, req, response) {
        const refreshToken = req.cookies?.refreshToken || refreshDto.token;
        if (!refreshToken) {
            throw new common_1.UnauthorizedException("Refresh token requerido");
        }
        const payload = await this.tokenService.verifyRefreshToken(refreshToken);
        if (payload) {
            let profile;
            if (payload.role === "admin") {
                const pool = this.dbService.getPool();
                const [rows] = await pool.query('SELECT * FROM admins WHERE id = ?', [payload.sub]);
                const admin = rows[0];
                if (!admin)
                    throw new common_1.UnauthorizedException("Admin no encontrado");
                profile = {
                    id: admin.id,
                    email: admin.email,
                    name: admin.name
                };
            }
            else {
                profile = await this.userService.findById(Number(payload.sub));
                if (!profile)
                    throw new common_1.UnauthorizedException("Usuario no encontrado");
            }
            const newAccessToken = await this.tokenService.generateAccessToken(profile, payload.role);
            response.cookie('accessToken', newAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 15 * 60 * 1000,
                path: '/',
            });
            return {
                message: 'Token renovado exitosamente',
                user: profile
            };
        }
        throw new common_1.UnauthorizedException("Refresh token inválido");
    }
    async logout(response) {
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
    getProfile(req) {
        return { profile: req.user.profile, role: req.user.role };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)("login"),
    (0, swagger_1.ApiOperation)({ summary: 'Usuario inicia sesión para obtener access y refresh tokens.' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Tokens generados correctamente.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Credenciales inálidas.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)("admin/login"),
    (0, swagger_1.ApiOperation)({ summary: 'El administrador inicia sesión para obtener access y refresh tokens.' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Tokens generados correctamente.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Credenciales inválidas.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "adminLogin", null);
__decorate([
    (0, common_1.Post)("refresh"),
    (0, swagger_1.ApiOperation)({ summary: 'Refresh access and refresh tokens.' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Tokens refreshed successfully.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Invalid refresh token.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)("logout"),
    (0, swagger_1.ApiOperation)({ summary: 'Cierra la sesión del usuario y limpia las cookies.' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Logout exitoso.' }),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Get)("profile"),
    (0, swagger_1.ApiOperation)({ summary: 'Obtiene el perfil del usuario autenticado.' }),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'User profile retrieved successfully.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'El token es invalido o no se envio.' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getProfile", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)("auth"),
    (0, common_1.Controller)("auth"),
    __metadata("design:paramtypes", [token_service_1.TokenService,
        users_service_1.UserService,
        db_service_1.DbService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map