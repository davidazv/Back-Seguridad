import { UserResponseDto } from "src/users/dto/user-response.dto";
import { UpdateUserDto } from "src/users/dto/user-update.dto";
import { UserService } from "src/users/users.service";
export declare class AdminUsersController {
    private readonly userService;
    constructor(userService: UserService);
    getAllUsers(): Promise<UserResponseDto[]>;
    getUserById(id: number): Promise<UserResponseDto>;
    updateUserById(id: number, updateUserDto: UpdateUserDto): Promise<UserResponseDto>;
}
