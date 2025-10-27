import { UsersRepository } from "./users.repository";
import { UserResponseDto } from "./dto/user-response.dto";
import { UpdateUserDto } from "./dto/user-update.dto";
export declare class UserService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    createUser(email: string, name: string, password: string): Promise<import("./users.repository").User | null>;
    findById(id: number): Promise<import("./users.repository").User | null>;
    validateUser(email: string, password: string): Promise<import("./users.repository").User | null>;
    getAllUsers(): Promise<UserResponseDto[]>;
    getUserById(id: number): Promise<UserResponseDto>;
    updateUser(id: number, updateData: UpdateUserDto): Promise<UserResponseDto>;
}
