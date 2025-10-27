import { DbService } from '../db/db.service';
import { ReportResponseDto } from './dto/report-response.dto';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CommentResponseDto } from './dto/comment-response.dto';
export declare class ReportService {
    private readonly dbService;
    constructor(dbService: DbService);
    findAllWithFilters(filters?: {
        dateFrom?: string;
        dateTo?: string;
        categoryId?: number;
        statusId?: number;
    }): Promise<ReportResponseDto[]>;
    findByUserId(userId: number, filters?: {
        dateFrom?: string;
        dateTo?: string;
        categoryId?: number;
        statusId?: number;
    }): Promise<ReportResponseDto[]>;
    findAll(): Promise<ReportResponseDto[]>;
    findById(id: number): Promise<ReportResponseDto>;
    create(userId: number, createReportDto: CreateReportDto): Promise<ReportResponseDto>;
    createGuestReport(createReportDto: CreateReportDto): Promise<ReportResponseDto>;
    updateAsAdmin(id: number, updateReportDto: UpdateReportDto): Promise<ReportResponseDto>;
    update(id: number, userId: number, updateReportDto: UpdateReportDto): Promise<ReportResponseDto>;
    delete(id: number, userId: number): Promise<void>;
    private processUploadedFiles;
    createWithFiles(userId: number, createReportDto: CreateReportDto, files?: Express.Multer.File[]): Promise<ReportResponseDto>;
    createGuestReportWithFiles(createReportDto: CreateReportDto, files?: Express.Multer.File[]): Promise<ReportResponseDto>;
    getComments(reportId: number): Promise<CommentResponseDto[]>;
    addComment(reportId: number, adminId: number, createCommentDto: CreateCommentDto): Promise<CommentResponseDto>;
    updateComment(commentId: number, adminId: number, updateCommentDto: CreateCommentDto): Promise<CommentResponseDto>;
    deleteComment(commentId: number, adminId: number): Promise<void>;
    private getCommentById;
    private mapCommentToDto;
    private mapToDto;
}
