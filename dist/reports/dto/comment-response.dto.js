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
exports.CommentResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CommentResponseDto {
    id;
    report_id;
    admin_id;
    admin_name;
    comment;
    is_internal;
    created_at;
    updated_at;
}
exports.CommentResponseDto = CommentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID único del comentario' }),
    __metadata("design:type", Number)
], CommentResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del reporte al que pertenece el comentario' }),
    __metadata("design:type", Number)
], CommentResponseDto.prototype, "report_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID del administrador que creó el comentario' }),
    __metadata("design:type", Number)
], CommentResponseDto.prototype, "admin_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nombre del administrador que creó el comentario', required: false }),
    __metadata("design:type", String)
], CommentResponseDto.prototype, "admin_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Texto del comentario' }),
    __metadata("design:type", String)
], CommentResponseDto.prototype, "comment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Si es true, el comentario solo lo ven otros admins' }),
    __metadata("design:type", Boolean)
], CommentResponseDto.prototype, "is_internal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de creación del comentario' }),
    __metadata("design:type", String)
], CommentResponseDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Fecha de última actualización del comentario' }),
    __metadata("design:type", String)
], CommentResponseDto.prototype, "updated_at", void 0);
//# sourceMappingURL=comment-response.dto.js.map