import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class RegisterDto {
  @ApiProperty({ example: "dev@company.com" })
  @IsEmail()
  email: string;

  @ApiProperty({ example: "super-secret-pw", minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ required: false, example: "Ada Lovelace" })
  @IsOptional()
  @IsString()
  name?: string;
}

export class LoginDto {
  @ApiProperty({ example: "dev@company.com" })
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  password: string;
}
