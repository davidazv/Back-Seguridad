import { DbService } from "src/db/db.service";
export type User = {
    id: number;
    email: string;
    name: string;
    password_hash: string;
    salt: string;
};
export declare class UsersRepository {
    private readonly db;
    constructor(db: DbService);
    createUser(email: string, name: string, password_hash: string, salt: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    findAll(): Promise<User[]>;
    updateUser(id: number, updates: Partial<Pick<User, "email" | "name" | "password_hash">>): Promise<User | null>;
}
