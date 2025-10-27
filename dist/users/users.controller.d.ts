import { UserService } from "./users.service";
import type { AuthenticatedRequest } from "src/common/interfaces/authenticated-request";
import { UserResponseDto } from "./dto/user-response.dto";
import { UpdateUserDto } from "./dto/user-update.dto";
export declare class CreateUserDto {
    email: string;
    name: string;
    password: string;
}
export declare class UsersController {
    private readonly userService;
    constructor(userService: UserService);
    createUser(createUserDto: CreateUserDto): Promise<import("./users.repository").User | null>;
    updateOwnProfile(req: AuthenticatedRequest, updateUserDto: UpdateUserDto): Promise<UserResponseDto>;
}
