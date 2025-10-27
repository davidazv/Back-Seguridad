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
exports.HelpController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const help_service_1 = require("./help.service");
const create_help_request_dto_1 = require("./dto/create-help-request.dto");
const help_request_response_dto_1 = require("./dto/help-request-response.dto");
const respond_help_request_dto_1 = require("./dto/respond-help-request.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const admin_guard_1 = require("../common/guards/admin.guard");
let HelpController = class HelpController {
    helpService;
    constructor(helpService) {
        this.helpService = helpService;
    }
    async create(req, createHelpRequestDto) {
        return this.helpService.create(req.user.userId, createHelpRequestDto);
    }
    async getMyRequests(req) {
        return this.helpService.findByUserId(req.user.userId);
    }
    async getAllRequests() {
        return this.helpService.findAll();
    }
    async getPendingRequests() {
        return this.helpService.findPending();
    }
    async getRequest(id) {
        return this.helpService.findById(id);
    }
    async respondToRequest(id, req, respondDto) {
        return this.helpService.respond(id, req.user.userId, respondDto);
    }
    async assignRequest(id, req) {
        return this.helpService.assign(id, req.user.userId);
    }
};
exports.HelpController = HelpController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Crear nueva solicitud de ayuda' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Solicitud de ayuda creada exitosamente',
        type: help_request_response_dto_1.HelpRequestResponseDto
    }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_help_request_dto_1.CreateHelpRequestDto]),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('my-requests'),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener mis solicitudes de ayuda' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de solicitudes del usuario',
        type: [help_request_response_dto_1.HelpRequestResponseDto]
    }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "getMyRequests", null);
__decorate([
    (0, common_1.Get)('admin/all'),
    (0, common_1.UseGuards)(admin_guard_1.AdminGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener todas las solicitudes (Admin)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de todas las solicitudes',
        type: [help_request_response_dto_1.HelpRequestResponseDto]
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "getAllRequests", null);
__decorate([
    (0, common_1.Get)('admin/pending'),
    (0, common_1.UseGuards)(admin_guard_1.AdminGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener solicitudes pendientes (Admin)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Lista de solicitudes pendientes',
        type: [help_request_response_dto_1.HelpRequestResponseDto]
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "getPendingRequests", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener solicitud por ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Detalle de la solicitud',
        type: help_request_response_dto_1.HelpRequestResponseDto
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "getRequest", null);
__decorate([
    (0, common_1.Patch)(':id/respond'),
    (0, common_1.UseGuards)(admin_guard_1.AdminGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Responder a solicitud de ayuda (Admin)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Respuesta enviada exitosamente',
        type: help_request_response_dto_1.HelpRequestResponseDto
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, respond_help_request_dto_1.RespondHelpRequestDto]),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "respondToRequest", null);
__decorate([
    (0, common_1.Patch)(':id/assign'),
    (0, common_1.UseGuards)(admin_guard_1.AdminGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Asignar solicitud a admin (Admin)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Solicitud asignada exitosamente',
        type: help_request_response_dto_1.HelpRequestResponseDto
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], HelpController.prototype, "assignRequest", null);
exports.HelpController = HelpController = __decorate([
    (0, swagger_1.ApiTags)('help-requests'),
    (0, common_1.Controller)('help-requests'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [help_service_1.HelpService])
], HelpController);
//# sourceMappingURL=help.controller.js.map