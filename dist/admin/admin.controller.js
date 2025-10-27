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
exports.AdminUsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const admin_guard_1 = require("../common/guards/admin.guard");
const user_response_dto_1 = require("../users/dto/user-response.dto");
const user_update_dto_1 = require("../users/dto/user-update.dto");
const users_service_1 = require("../users/users.service");
let AdminUsersController = class AdminUsersController {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    async getAllUsers() {
        return this.userService.getAllUsers();
    }
    async getUserById(id) {
        return this.userService.getUserById(id);
    }
    async updateUserById(id, updateUserDto) {
        return this.userService.updateUser(id, updateUserDto);
    }
};
exports.AdminUsersController = AdminUsersController;
__decorate([
    (0, common_1.Get)("list"),
    (0, swagger_1.ApiOperation)({ summary: "Obtener lista de todos los usuarios, solo lo puede hacer el admin" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Lista de usuarios obtenida exitosamente.",
        type: [user_response_dto_1.UserResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Token inválido o no enviado." }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: "Acceso denegado. Se requieren permisos de administrador.",
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "getAllUsers", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Obtener usuario por ID, solo lo puede hacer el admin" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "ID del usuario", type: "number" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Usuario obtenido exitosamente.",
        type: user_response_dto_1.UserResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Token inválido o no enviado." }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: "Acceso denegado. Se requieren permisos de administrador.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Usuario no encontrado." }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "getUserById", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Actualizar usuario por ID, solo lo puede hacer el admin" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "ID del usuario a actualizar", type: "number" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Usuario actualizado exitosamente.",
        type: user_response_dto_1.UserResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Token inválido o no enviado." }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: "Acceso denegado. Se requieren permisos de administrador.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Usuario no encontrado." }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, user_update_dto_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "updateUserById", null);
exports.AdminUsersController = AdminUsersController = __decorate([
    (0, swagger_1.ApiTags)("admin"),
    (0, common_1.Controller)("admin"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, admin_guard_1.AdminGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [users_service_1.UserService])
], AdminUsersController);
//# sourceMappingURL=admin.controller.js.map