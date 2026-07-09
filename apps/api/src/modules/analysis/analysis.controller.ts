import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { AnalysisService } from "./analysis.service";
import { CreateAnalysisDto } from "./dto/create-analysis.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import type { AuthUser } from "../auth/strategies/jwt.strategy";

@ApiTags("analyses")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("analyses")
export class AnalysisController {
  constructor(private readonly analysis: AnalysisService) {}

  @Post()
  @ApiOperation({ summary: "Queue a new analysis job" })
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateAnalysisDto) {
    return this.analysis.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: "List the current user's analyses" })
  list(@CurrentUser() user: AuthUser) {
    return this.analysis.listForUser(user.id);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get analysis status & results (poll until completed)" })
  get(@CurrentUser() user: AuthUser, @Param("id") id: string) {
    return this.analysis.findOneForUser(id, user.id);
  }
}
