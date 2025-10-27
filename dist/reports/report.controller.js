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
exports.ReportController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const crypto_1 = require("crypto");
const report_service_1 = require("./report.service");
const report_response_dto_1 = require("./dto/report-response.dto");
const create_report_dto_1 = require("./dto/create-report.dto");
const update_report_dto_1 = require("./dto/update-report.dto");
const create_comment_dto_1 = require("./dto/create-comment.dto");
const comment_response_dto_1 = require("./dto/comment-response.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const admin_guard_1 = require("../common/guards/admin.guard");
let ReportController = class ReportController {
    reportService;
    constructor(reportService) {
        this.reportService = reportService;
    }
    async findAllAcceptedReports(dateFrom, dateTo, categoryId) {
        const filters = {
            dateFrom: dateFrom || undefined,
            dateTo: dateTo || undefined,
            categoryId: categoryId ? parseInt(categoryId) : undefined,
            statusId: 2,
        };
        return await this.reportService.findAllWithFilters(filters);
    }
    async findAllReportsAdmin(dateFrom, dateTo, categoryId, statusId) {
        const filters = {
            dateFrom: dateFrom || undefined,
            dateTo: dateTo || undefined,
            categoryId: categoryId ? parseInt(categoryId) : undefined,
            statusId: statusId ? parseInt(statusId) : undefined,
        };
        return await this.reportService.findAllWithFilters(filters);
    }
    async findMyReports(req, dateFrom, dateTo, categoryId, statusId) {
        const userId = req.user.profile.id;
        const filters = {
            dateFrom: dateFrom || undefined,
            dateTo: dateTo || undefined,
            categoryId: categoryId ? parseInt(categoryId) : undefined,
            statusId: statusId ? parseInt(statusId) : undefined,
        };
        return await this.reportService.findByUserId(userId, filters);
    }
    async findOne(id) {
        return await this.reportService.findById(id);
    }
    async createGuestReport(createReportDto, files) {
        const guestReportDto = { ...createReportDto, is_anonymous: true };
        return await this.reportService.createGuestReportWithFiles(guestReportDto, files);
    }
    async create(req, createReportDto, files) {
        const userId = req.user.profile.id;
        return await this.reportService.createWithFiles(userId, createReportDto, files);
    }
    async updateAsAdmin(id, updateReportDto) {
        return await this.reportService.updateAsAdmin(id, updateReportDto);
    }
    async update(req, id, updateReportDto) {
        const userId = req.user.profile.id;
        return await this.reportService.update(id, userId, updateReportDto);
    }
    async delete(req, id) {
        const userId = req.user.profile.id;
        await this.reportService.delete(id, userId);
        return { message: 'Reporte eliminado exitosamente' };
    }
    async getReportComments(reportId) {
        return await this.reportService.getComments(reportId);
    }
    async addReportComment(req, reportId, createCommentDto) {
        const adminId = req.user.profile.id;
        return await this.reportService.addComment(reportId, adminId, createCommentDto);
    }
    async updateComment(req, commentId, updateCommentDto) {
        const adminId = req.user.profile.id;
        return await this.reportService.updateComment(commentId, adminId, updateCommentDto);
    }
    async deleteComment(req, commentId) {
        const adminId = req.user.profile.id;
        await this.reportService.deleteComment(commentId, adminId);
        return { message: 'Comentario eliminado exitosamente' };
    }
};
exports.ReportController = ReportController;
__decorate([
    (0, common_1.Get)('public/accepted'),
    (0, swagger_1.ApiOperation)({ summary: 'Ver todos los reportes ACEPTADOS (sin autenticación)' }),
    (0, swagger_1.ApiQuery)({ name: 'dateFrom', required: false, description: 'Fecha desde (YYYY-MM-DD)', example: '2025-09-01' }),
    (0, swagger_1.ApiQuery)({ name: 'dateTo', required: false, description: 'Fecha hasta (YYYY-MM-DD)', example: '2025-09-30' }),
    (0, swagger_1.ApiQuery)({ name: 'categoryId', required: false, description: 'ID de categoría de fraude', type: Number, example: 1 }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de reportes aceptados (públicos).', type: [report_response_dto_1.ReportResponseDto] }),
    __param(0, (0, common_1.Query)('dateFrom')),
    __param(1, (0, common_1.Query)('dateTo')),
    __param(2, (0, common_1.Query)('categoryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "findAllAcceptedReports", null);
__decorate([
    (0, common_1.Get)('admin/all'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Ver TODOS los reportes con filtros (admin panel)' }),
    (0, swagger_1.ApiQuery)({ name: 'dateFrom', required: false, description: 'Fecha desde (YYYY-MM-DD)', example: '2025-09-01' }),
    (0, swagger_1.ApiQuery)({ name: 'dateTo', required: false, description: 'Fecha hasta (YYYY-MM-DD)', example: '2025-09-30' }),
    (0, swagger_1.ApiQuery)({ name: 'categoryId', required: false, description: 'ID de categoría de fraude', type: Number, example: 1 }),
    (0, swagger_1.ApiQuery)({ name: 'statusId', required: false, description: 'ID de estado (1=Pendiente, 2=Aceptado, 3=Rechazado)', type: Number, example: 1 }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de todos los reportes (admin).', type: [report_response_dto_1.ReportResponseDto] }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    __param(0, (0, common_1.Query)('dateFrom')),
    __param(1, (0, common_1.Query)('dateTo')),
    __param(2, (0, common_1.Query)('categoryId')),
    __param(3, (0, common_1.Query)('statusId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "findAllReportsAdmin", null);
__decorate([
    (0, common_1.Get)('my-reports'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Ver MIS reportes con filtros (requiere login)' }),
    (0, swagger_1.ApiQuery)({ name: 'dateFrom', required: false, description: 'Fecha desde (YYYY-MM-DD)', example: '2025-09-01' }),
    (0, swagger_1.ApiQuery)({ name: 'dateTo', required: false, description: 'Fecha hasta (YYYY-MM-DD)', example: '2025-09-30' }),
    (0, swagger_1.ApiQuery)({ name: 'categoryId', required: false, description: 'ID de categoría de fraude', type: Number, example: 1 }),
    (0, swagger_1.ApiQuery)({ name: 'statusId', required: false, description: 'ID de estado (1=Pendiente, 2=Aceptado, 3=Rechazado)', type: Number, example: 1 }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de mis reportes personales.', type: [report_response_dto_1.ReportResponseDto] }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('dateFrom')),
    __param(2, (0, common_1.Query)('dateTo')),
    __param(3, (0, common_1.Query)('categoryId')),
    __param(4, (0, common_1.Query)('statusId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "findMyReports", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener un reporte específico por ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Reporte encontrado.', type: report_response_dto_1.ReportResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('guest'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 5, {
        storage: (0, multer_1.diskStorage)({
            destination: (0, path_1.join)(__dirname, '../../public/uploads'),
            filename: (req, file, cb) => {
                const timestamp = Date.now();
                const randomNum = (0, crypto_1.randomBytes)(2).readUInt16BE(0);
                const extension = file.originalname.split('.').pop();
                const filename = `evidence_${timestamp}_${randomNum}.${extension}`;
                cb(null, filename);
            }
        }),
        fileFilter: (req, file, cb) => {
            const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (allowedMimes.includes(file.mimetype)) {
                cb(null, true);
            }
            else {
                cb(new Error('Solo se permiten archivos de imagen (JPG, PNG, WebP)'), false);
            }
        },
        limits: {
            fileSize: 5 * 1024 * 1024,
            files: 5,
            fieldSize: 1 * 1024 * 1024,
        }
    })),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un nuevo reporte como invitado (siempre anónimo, sin autenticación) con archivos adjuntos' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Reporte de invitado creado exitosamente.', type: report_response_dto_1.ReportResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Datos inválidos.' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_report_dto_1.CreateReportDto, Array]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "createGuestReport", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 5, {
        storage: (0, multer_1.diskStorage)({
            destination: (0, path_1.join)(__dirname, '../../public/uploads'),
            filename: (req, file, cb) => {
                const timestamp = Date.now();
                const randomNum = (0, crypto_1.randomBytes)(2).readUInt16BE(0);
                const extension = file.originalname.split('.').pop();
                const filename = `evidence_${timestamp}_${randomNum}.${extension}`;
                cb(null, filename);
            }
        }),
        fileFilter: (req, file, cb) => {
            const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (allowedMimes.includes(file.mimetype)) {
                cb(null, true);
            }
            else {
                cb(new Error('Solo se permiten archivos de imagen (JPG, PNG, WebP)'), false);
            }
        },
        limits: {
            fileSize: 5 * 1024 * 1024,
            files: 5,
            fieldSize: 1 * 1024 * 1024,
        }
    })),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un nuevo reporte (puede ser anónimo) con archivos adjuntos' }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Reporte creado exitosamente.', type: report_response_dto_1.ReportResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Datos inválidos.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_report_dto_1.CreateReportDto, Array]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "create", null);
__decorate([
    (0, common_1.Put)('admin/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un reporte como admin (sin restricciones)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte a actualizar', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Reporte actualizado.', type: report_response_dto_1.ReportResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_report_dto_1.UpdateReportDto]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "updateAsAdmin", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un reporte (solo si está pendiente)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte a actualizar', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Reporte actualizado.', type: report_response_dto_1.ReportResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Sin permiso o reporte ya no está pendiente.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, update_report_dto_1.UpdateReportDto]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar un reporte (solo si está pendiente)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte a eliminar', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Reporte eliminado.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Sin permiso o reporte ya no está pendiente.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(':id/comments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, admin_guard_1.AdminGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener todos los comentarios de un reporte (solo admins)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista de comentarios del reporte.', type: [comment_response_dto_1.CommentResponseDto] }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Solo administradores pueden ver comentarios.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "getReportComments", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, admin_guard_1.AdminGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Agregar un comentario a un reporte (solo admins)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID del reporte', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Comentario creado exitosamente.', type: comment_response_dto_1.CommentResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Solo administradores pueden agregar comentarios.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Reporte no encontrado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_comment_dto_1.CreateCommentDto]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "addReportComment", null);
__decorate([
    (0, common_1.Put)('comments/:commentId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, admin_guard_1.AdminGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Editar un comentario (solo el admin que lo creó)' }),
    (0, swagger_1.ApiParam)({ name: 'commentId', description: 'ID del comentario', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Comentario actualizado.', type: comment_response_dto_1.CommentResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Solo administradores pueden editar comentarios.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Comentario no encontrado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('commentId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, create_comment_dto_1.CreateCommentDto]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "updateComment", null);
__decorate([
    (0, common_1.Delete)('comments/:commentId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, admin_guard_1.AdminGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Eliminar un comentario (solo el admin que lo creó)' }),
    (0, swagger_1.ApiParam)({ name: 'commentId', description: 'ID del comentario', type: 'number' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Comentario eliminado.' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'No autenticado.' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Solo administradores pueden eliminar comentarios.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Comentario no encontrado.' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], ReportController.prototype, "deleteComment", null);
exports.ReportController = ReportController = __decorate([
    (0, swagger_1.ApiTags)('reports'),
    (0, common_1.Controller)('reports'),
    __metadata("design:paramtypes", [report_service_1.ReportService])
], ReportController);
//# sourceMappingURL=report.controller.js.map