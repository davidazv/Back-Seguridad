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
exports.RespondHelpRequestDto = exports.HelpRequestStatus = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var HelpRequestStatus;
(function (HelpRequestStatus) {
    HelpRequestStatus["PENDING"] = "pending";
    HelpRequestStatus["IN_PROGRESS"] = "in_progress";
    HelpRequestStatus["RESOLVED"] = "resolved";
    HelpRequestStatus["CLOSED"] = "closed";
})(HelpRequestStatus || (exports.HelpRequestStatus = HelpRequestStatus = {}));
class RespondHelpRequestDto {
    admin_response;
    status;
}
exports.RespondHelpRequestDto = RespondHelpRequestDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Respuesta del administrador',
        example: 'Hola, entiendo tu preocupación. Lo primero que debes hacer es colgar inmediatamente...'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], RespondHelpRequestDto.prototype, "admin_response", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nuevo estado de la solicitud',
        enum: HelpRequestStatus,
        example: HelpRequestStatus.RESOLVED,
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(HelpRequestStatus),
    __metadata("design:type", String)
], RespondHelpRequestDto.prototype, "status", void 0);
//# sourceMappingURL=respond-help-request.dto.js.map