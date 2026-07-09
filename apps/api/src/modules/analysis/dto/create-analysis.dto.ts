import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateAnalysisDto {
  @ApiProperty({ enum: ["code-review", "architecture", "documentation"] })
  @IsEnum(["code-review", "architecture", "documentation"])
  kind: "code-review" | "architecture" | "documentation";

  @ApiProperty({ description: "Source code to analyse" })
  @IsString()
  @MinLength(1)
  @MaxLength(200_000)
  source: string;

  @ApiProperty({ required: false, example: "typescript" })
  @IsOptional()
  @IsString()
  language?: string;

  @ApiProperty({ required: false, enum: ["gemini", "openai", "claude"] })
  @IsOptional()
  @IsEnum(["gemini", "openai", "claude"])
  provider?: "gemini" | "openai" | "claude";
}
