import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "../strategies/jwt.strategy";

/** Pulls the authenticated user (set by JwtStrategy) off the request. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user,
);
