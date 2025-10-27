export declare class ReportResponseDto {
    id: number;
    user_id: number;
    user_name?: string;
    category_id: number;
    category_name?: string;
    status_id: number;
    status_name?: string;
    title: string;
    description: string;
    incident_date?: string;
    location?: string;
    fraud_contact?: string;
    evidence_url?: string;
    assigned_admin_id?: number;
    assigned_admin_name?: string;
    is_anonymous: boolean;
    created_at: string;
    updated_at: string;
}
