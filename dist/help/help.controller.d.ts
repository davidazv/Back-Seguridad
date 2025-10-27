import { HelpService } from './help.service';
import { CreateHelpRequestDto } from './dto/create-help-request.dto';
import { HelpRequestResponseDto } from './dto/help-request-response.dto';
import { RespondHelpRequestDto } from './dto/respond-help-request.dto';
export declare class HelpController {
    private readonly helpService;
    constructor(helpService: HelpService);
    create(req: any, createHelpRequestDto: CreateHelpRequestDto): Promise<HelpRequestResponseDto>;
    getMyRequests(req: any): Promise<HelpRequestResponseDto[]>;
    getAllRequests(): Promise<HelpRequestResponseDto[]>;
    getPendingRequests(): Promise<HelpRequestResponseDto[]>;
    getRequest(id: number): Promise<HelpRequestResponseDto>;
    respondToRequest(id: number, req: any, respondDto: RespondHelpRequestDto): Promise<HelpRequestResponseDto>;
    assignRequest(id: number, req: any): Promise<HelpRequestResponseDto>;
}
