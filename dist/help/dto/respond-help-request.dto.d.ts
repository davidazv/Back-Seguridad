export declare enum HelpRequestStatus {
    PENDING = "pending",
    IN_PROGRESS = "in_progress",
    RESOLVED = "resolved",
    CLOSED = "closed"
}
export declare class RespondHelpRequestDto {
    admin_response: string;
    status?: HelpRequestStatus;
}
