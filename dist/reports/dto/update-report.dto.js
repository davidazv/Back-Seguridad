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
exports.UpdateReportDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class UpdateReportDto {
    category_id;
    status_id;
    title;
    description;
    incident_date;
    location;
    evidence_url;
    assigned_admin_id;
}
exports.UpdateReportDto = UpdateReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'ID de la categoría del reporte',
        required: false
    }),
    __metadata("design:type", Number)
], UpdateReportDto.prototype, "category_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(3),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiProperty)({
        example: 2,
        description: 'ID del estado del reporte (1=Pendiente, 2=Aceptado, 3=Rechazado)',
        required: false
    }),
    __metadata("design:type", Number)
], UpdateReportDto.prototype, "status_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        example: 'Sitio web fraudulento de banco (actualizado)',
        description: 'Título breve del reporte',
        required: false
    }),
    __metadata("design:type", String)
], UpdateReportDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(20),
    (0, swagger_1.ApiProperty)({
        example: 'Descripción actualizada del incidente',
        description: 'Descripción detallada del incidente',
        required: false
    }),
    __metadata("design:type", String)
], UpdateReportDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: '2025-09-25',
        description: 'Fecha en que ocurrió el incidente',
        required: false
    }),
    __metadata("design:type", String)
], UpdateReportDto.prototype, "incident_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'Ciudad de México, CDMX',
        description: 'Ubicación donde ocurrió el incidente',
        required: false
    }),
    __metadata("design:type", String)
], UpdateReportDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'http://localhost:3000/public/uploads/nueva-evidencia.png',
        description: 'URL de la imagen de evidencia',
        required: false
    }),
    __metadata("design:type", String)
], UpdateReportDto.prototype, "evidence_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'ID del administrador asignado al reporte',
        required: false
    }),
    __metadata("design:type", Number)
], UpdateReportDto.prototype, "assigned_admin_id", void 0);
//# sourceMappingURL=update-report.dto.js.map