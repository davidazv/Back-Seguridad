import { DbService } from '../db/db.service';
import { CreateHelpRequestDto } from './dto/create-help-request.dto';
import { HelpRequestResponseDto } from './dto/help-request-response.dto';
import { RespondHelpRequestDto } from './dto/respond-help-request.dto';
export declare class HelpService {
    private readonly dbService;
    constructor(dbService: DbService);
    create(userId: number, createHelpRequestDto: CreateHelpRequestDto): Promise<HelpRequestResponseDto>;
    findByUserId(userId: number): Promise<HelpRequestResponseDto[]>;
    findAll(): Promise<HelpRequestResponseDto[]>;
    findPending(): Promise<HelpRequestResponseDto[]>;
    findById(id: number): Promise<HelpRequestResponseDto>;
    respond(id: number, adminId: number, respondDto: RespondHelpRequestDto): Promise<HelpRequestResponseDto>;
    assign(id: number, adminId: number): Promise<HelpRequestResponseDto>;
    private createNotification;
    private mapToDto;
}
