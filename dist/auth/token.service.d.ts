import { JwtService } from "@nestjs/jwt";
export type UserProfile = {
    id: number;
    email: string;
    name: string;
};
export type AccessPayload = {
    sub: string;
    type: "access";
    profile: UserProfile;
    role: "user" | "admin";
};
export type RefreshPayload = {
    sub: string;
    type: "refresh";
    role: "user" | "admin";
};
export declare class TokenService {
    private readonly jwtService;
    constructor(jwtService: JwtService);
    generateAccessToken(profile: UserProfile, role: "user" | "admin"): Promise<string>;
    generateRefreshToken(profile: UserProfile, role: "user" | "admin"): Promise<string>;
    verifyAccessToken(token: string): Promise<AccessPayload>;
    verifyRefreshToken(token: string): Promise<RefreshPayload>;
}
