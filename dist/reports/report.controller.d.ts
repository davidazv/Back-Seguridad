import { ReportService } from './report.service';
import { ReportResponseDto } from './dto/report-response.dto';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CommentResponseDto } from './dto/comment-response.dto';
import type { AuthenticatedRequest } from 'src/common/interfaces/authenticated-request';
export declare class ReportController {
    private readonly reportService;
    constructor(reportService: ReportService);
    findAllAcceptedReports(dateFrom?: string, dateTo?: string, categoryId?: string): Promise<ReportResponseDto[]>;
    findAllReportsAdmin(dateFrom?: string, dateTo?: string, categoryId?: string, statusId?: string): Promise<ReportResponseDto[]>;
    findMyReports(req: AuthenticatedRequest, dateFrom?: string, dateTo?: string, categoryId?: string, statusId?: string): Promise<ReportResponseDto[]>;
    findOne(id: number): Promise<ReportResponseDto>;
    createGuestReport(createReportDto: CreateReportDto, files?: Express.Multer.File[]): Promise<ReportResponseDto>;
    create(req: AuthenticatedRequest, createReportDto: CreateReportDto, files?: Express.Multer.File[]): Promise<ReportResponseDto>;
    updateAsAdmin(id: number, updateReportDto: UpdateReportDto): Promise<ReportResponseDto>;
    update(req: AuthenticatedRequest, id: number, updateReportDto: UpdateReportDto): Promise<ReportResponseDto>;
    delete(req: AuthenticatedRequest, id: number): Promise<{
        message: string;
    }>;
    getReportComments(reportId: number): Promise<CommentResponseDto[]>;
    addReportComment(req: AuthenticatedRequest, reportId: number, createCommentDto: CreateCommentDto): Promise<CommentResponseDto>;
    updateComment(req: AuthenticatedRequest, commentId: number, updateCommentDto: CreateCommentDto): Promise<CommentResponseDto>;
    deleteComment(req: AuthenticatedRequest, commentId: number): Promise<{
        message: string;
    }>;
}
