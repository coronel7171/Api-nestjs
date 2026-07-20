import { IsNotEmpty, IsString } from "class-validator";

export class CreateTaskDto {
  @IsString()
  title: string | undefined;

  @IsString()
  description: string | undefined;
}