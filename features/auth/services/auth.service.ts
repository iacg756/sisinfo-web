import { BaseService } from "@/services/api/base.service";
import { LoginDto, RegisterDto, Usuario, AuthUser } from "@/types";

class AuthService extends BaseService {
    constructor() {
        super("auth");
    }

    async register(data: RegisterDto): Promise<AuthUser> {
        return this.post<AuthUser, RegisterDto>("/register", data);
    }

    async login(data: LoginDto): Promise<{ access_token: string; usuario: AuthUser }> {
        const response = await this.post<{ access_token: string; usuario: AuthUser }, LoginDto>("/login", data);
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

    async checkAuthStatus(): Promise<{ usuario: AuthUser }> {
        return this.get<{ usuario: AuthUser }>("/check-status");
    }
}

export const authService = new AuthService();
