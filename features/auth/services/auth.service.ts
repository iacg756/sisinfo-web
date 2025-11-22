import { BaseService } from "@/services/api/base.service";
import { LoginDto, RegisterDto, Usuario } from "@/types";

class AuthService extends BaseService {
    constructor() {
        super("auth");
    }

    async register(data: RegisterDto): Promise<Usuario> {
        return this.post<Usuario, RegisterDto>("/register", data);
    }

    async login(data: LoginDto): Promise<{ access_token: string; usuario: Usuario }> {
        const response = await this.post<{ access_token: string; usuario: Usuario }, LoginDto>("/login", data);
        if (response.access_token) {
            localStorage.setItem('token', response.access_token);
        }
        return response;
    }

    async logout(): Promise<void> {
        await this.post("/logout", {});
        localStorage.removeItem('token');
    }

    async refreshToken(): Promise<{ access_token: string }> {
        const response = await this.post<{ access_token: string }, {}>("/refresh", {});
        if (response.access_token) {
            localStorage.setItem('token', response.access_token);
        }
        return response;
    }

    async checkAuthStatus(): Promise<{ usuario: Usuario }> {
        return this.get<{ usuario: Usuario }>("/check-status");
    }
}

export const authService = new AuthService();
