import type { Response } from 'express';
import { TokenService } from "./token.service";
import { UserService } from "src/users/users.service";
import type { AuthenticatedRequest } from "src/common/interfaces/authenticated-request";
import { DbService } from "../db/db.service";
export declare class AuthController {
    private readonly tokenService;
    private readonly userService;
    private readonly dbService;
    constructor(tokenService: TokenService, userService: UserService, dbService: DbService);
    login(loginDto: {
        email: string;
        password: string;
    }, response: Response): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            name: string;
        };
    }>;
    adminLogin(body: {
        email: string;
        password: string;
    }, response: Response): Promise<{
        message: string;
        profile: {
            id: any;
            email: any;
            name: any;
        };
    }>;
    refresh(refreshDto: {
        token?: string;
    }, req: any, response: Response): Promise<{
        message: string;
        user: any;
    }>;
    logout(response: Response): Promise<{
        message: string;
    }>;
    getProfile(req: AuthenticatedRequest): {
        profile: {
            id: number;
            email: string;
            name: string;
        };
        role: "user" | "admin";
    };
}
