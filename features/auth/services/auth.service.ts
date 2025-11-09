import {BaseService} from "@/services/api/base.service";
import {LoginDto, RegisterDto, Usuario} from "@/types";

class AuthService extends BaseService {
    constructor() {
        super("auth");
    }

    async register(data: RegisterDto): Promise<Usuario> {
        return this.post<Usuario, RegisterDto>("/register", data);
    }

    async login(data: LoginDto): Promise<{ user: Usuario, message: string }> {
        return this.post<{ user: Usuario, message: string }, LoginDto>("/login", data);
    }
}

export const authService = new AuthService();
