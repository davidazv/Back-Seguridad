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
exports.FileController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const swagger_1 = require("@nestjs/swagger");
const crypto_1 = require("crypto");
let FileController = class FileController {
    uploadFile(file) {
        if (!file) {
            throw new common_1.BadRequestException('No se proporcionó ningún archivo');
        }
        return {
            fileKey: file.filename,
            url: `http://localhost:3000/public/uploads/${file.filename}`
        };
    }
};
exports.FileController = FileController;
__decorate([
    (0, common_1.Post)("upload"),
    (0, swagger_1.ApiOperation)({ summary: "Sube una imagen de evidencia para reportes" }),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'Imagen de evidencia (JPG, PNG, JPEG, WebP)',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Imagen subida correctamente.',
        schema: {
            type: 'object',
            properties: {
                fileKey: { type: 'string', description: 'Nombre del archivo' },
                url: { type: 'string', description: 'URL completa del archivo' }
            }
        }
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Archivo no válido o tipo no permitido.' }),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: (0, path_1.join)(__dirname, "../../public/uploads"),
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
            files: 1,
            fieldSize: 1 * 1024 * 1024,
        }
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], FileController.prototype, "uploadFile", null);
exports.FileController = FileController = __decorate([
    (0, swagger_1.ApiTags)('files'),
    (0, common_1.Controller)("files")
], FileController);
//# sourceMappingURL=file.controller.js.map