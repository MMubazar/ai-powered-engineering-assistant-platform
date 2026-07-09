import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import type { AppConfig } from "../../config/configuration";
import { UsersService } from "../users/users.service";
import { hashPassword, verifyPassword } from "./password.util";
import { RegisterDto, LoginDto } from "./dto/auth.dto";
import type { JwtPayload } from "./strategies/jwt.strategy";

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService<AppConfig, true>,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.users.findByEmailWithSecret(dto.email);
    if (existing) throw new ConflictException("Email already registered");

    const passwordHash = await hashPassword(dto.password);
    const user = await this.users.create({ email: dto.email, passwordHash, name: dto.name });
    return this.issueTokens(user.id, user.email);
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmailWithSecret(dto.email);
    if (!user || !(await verifyPassword(dto.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid credentials");
    }
    return this.issueTokens(user.id, user.email);
  }

  private issueTokens(userId: string, email: string) {
    const payload: JwtPayload = { sub: userId, email };
    const accessToken = this.jwt.sign(payload, {
      expiresIn: this.config.get("jwt.expiresIn", { infer: true }),
    });
    const refreshToken = this.jwt.sign(payload, {
      expiresIn: this.config.get("jwt.refreshExpiresIn", { infer: true }),
    });
    return { accessToken, refreshToken, user: { id: userId, email } };
  }
}
