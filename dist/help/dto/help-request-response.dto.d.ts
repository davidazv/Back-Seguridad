export declare class HelpRequestResponseDto {
    id: number;
    user_id: number;
    user_name?: string;
    title: string;
    description: string;
    priority: string;
    status: string;
    admin_response?: string;
    assigned_admin_id?: number;
    assigned_admin_name?: string;
    responded_at?: Date;
    created_at: Date;
    updated_at: Date;
}
