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
exports.ReportResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ReportResponseDto {
    id;
    user_id;
    user_name;
    category_id;
    category_name;
    status_id;
    status_name;
    title;
    description;
    incident_date;
    location;
    fraud_contact;
    evidence_url;
    assigned_admin_id;
    assigned_admin_name;
    is_anonymous;
    created_at;
    updated_at;
}
exports.ReportResponseDto = ReportResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID único del reporte' }),
    __metadata("design:type", Number)
], ReportResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del usuario que creó el reporte' }),
    __metadata("design:type", Number)
], ReportResponseDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del usuario que creó el reporte', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "user_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID de la categoría del reporte' }),
    __metadata("design:type", Number)
], ReportResponseDto.prototype, "category_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre de la categoría', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "category_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del estado del reporte' }),
    __metadata("design:type", Number)
], ReportResponseDto.prototype, "status_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del estado', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "status_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Título del reporte' }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Descripción detallada del reporte' }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha del incidente', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "incident_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Ubicación del incidente', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'URL, número, email o información de contacto del fraude', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "fraud_contact", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'URL de imagen de evidencia', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "evidence_url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del administrador asignado', required: false }),
    __metadata("design:type", Number)
], ReportResponseDto.prototype, "assigned_admin_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del administrador asignado', required: false }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "assigned_admin_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Si el reporte es anónimo' }),
    __metadata("design:type", Boolean)
], ReportResponseDto.prototype, "is_anonymous", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de creación' }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de última actualización' }),
    __metadata("design:type", String)
], ReportResponseDto.prototype, "updated_at", void 0);
//# sourceMappingURL=report-response.dto.js.map