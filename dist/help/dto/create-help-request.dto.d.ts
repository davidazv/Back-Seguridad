export declare enum Priority {
    URGENT = "urgent",
    NORMAL = "normal",
    LOW = "low"
}
export declare class CreateHelpRequestDto {
    title: string;
    description: string;
    priority?: Priority;
}
