import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator";


export class CreateUserDto {
    @IsEmail()
    email: string | undefined;
    @IsString()
    password: string | undefined;
    @IsString()
    @IsNotEmpty()
    name: string | undefined;
    @IsNumber()
    age: number | undefined;
}