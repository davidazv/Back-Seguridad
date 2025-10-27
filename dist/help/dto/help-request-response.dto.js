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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelpRequestResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class HelpRequestResponseDto {
    id;
    user_id;
    user_name;
    title;
    description;
    priority;
    status;
    admin_response;
    assigned_admin_id;
    assigned_admin_name;
    responded_at;
    created_at;
    updated_at;
}
exports.HelpRequestResponseDto = HelpRequestResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID único de la solicitud' }),
    __metadata("design:type", Number)
], HelpRequestResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del usuario que hizo la solicitud' }),
    __metadata("design:type", Number)
], HelpRequestResponseDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del usuario que hizo la solicitud' }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "user_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Título de la solicitud' }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Descripción del problema' }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Prioridad de la solicitud',
        enum: ['urgent', 'normal', 'low']
    }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Estado de la solicitud',
        enum: ['pending', 'in_progress', 'resolved', 'closed']
    }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Respuesta del administrador', required: false }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "admin_response", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del admin asignado', required: false }),
    __metadata("design:type", Number)
], HelpRequestResponseDto.prototype, "assigned_admin_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del admin asignado', required: false }),
    __metadata("design:type", String)
], HelpRequestResponseDto.prototype, "assigned_admin_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de respuesta', required: false }),
    __metadata("design:type", Date)
], HelpRequestResponseDto.prototype, "responded_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de creación' }),
    __metadata("design:type", Date)
], HelpRequestResponseDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de última actualización' }),
    __metadata("design:type", Date)
], HelpRequestResponseDto.prototype, "updated_at", void 0);
//# sourceMappingURL=help-request-response.dto.js.map