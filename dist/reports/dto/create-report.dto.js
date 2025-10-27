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
exports.CreateReportDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CreateReportDto {
    category_id;
    title;
    description;
    incident_date;
    location;
    fraud_contact;
    evidence_url;
    is_anonymous;
}
exports.CreateReportDto = CreateReportDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'ID de la categoría del reporte',
    }),
    __metadata("design:type", Number)
], CreateReportDto.prototype, "category_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        example: 'Sitio web fraudulento de banco',
        description: 'Título breve del reporte',
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(20),
    (0, swagger_1.ApiProperty)({
        example: 'Encontré un sitio web que imita la página de mi banco y solicita credenciales',
        description: 'Descripción detallada del incidente'
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: '2025-09-25',
        description: 'Fecha en que ocurrió el incidente (YYYY-MM-DD)',
        required: false
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "incident_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'Ciudad de México, CDMX',
        description: 'Ubicación física donde ocurrió el incidente',
        required: false
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'https://sitio-falso.com o +52 55 1234 5678',
        description: 'URL, número telefónico, email o información de contacto del fraude',
        required: false
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "fraud_contact", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'http://localhost:3000/public/uploads/evidencia.png',
        description: 'URL de la imagen de evidencia',
        required: false
    }),
    __metadata("design:type", String)
], CreateReportDto.prototype, "evidence_url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Type)(() => Boolean),
    (0, swagger_1.ApiProperty)({
        example: false,
        description: 'Si el reporte es anónimo o no',
        default: false,
        required: false
    }),
    __metadata("design:type", Boolean)
], CreateReportDto.prototype, "is_anonymous", void 0);
//# sourceMappingURL=create-report.dto.js.map