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
exports.CreateHelpRequestDto = exports.Priority = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var Priority;
(function (Priority) {
    Priority["URGENT"] = "urgent";
    Priority["NORMAL"] = "normal";
    Priority["LOW"] = "low";
})(Priority || (exports.Priority = Priority = {}));
class CreateHelpRequestDto {
    title;
    description;
    priority = Priority.NORMAL;
}
exports.CreateHelpRequestDto = CreateHelpRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Título de la solicitud de ayuda',
        example: 'Necesito ayuda urgente - Estafa en curso'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateHelpRequestDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Descripción detallada del problema',
        example: 'Me están llamando ahora mismo haciéndose pasar del banco, ¿qué hago?'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateHelpRequestDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Prioridad de la solicitud',
        enum: Priority,
        example: Priority.URGENT,
        required: false,
        default: Priority.NORMAL
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(Priority),
    __metadata("design:type", String)
], CreateHelpRequestDto.prototype, "priority", void 0);
//# sourceMappingURL=create-help-request.dto.js.map