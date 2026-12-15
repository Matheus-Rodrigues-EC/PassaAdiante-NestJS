import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { UserType } from '../../generated/prisma/enums.js';

export class CreateUserDto {
  @ApiProperty({
    example: 'Maria Silva',
    description: 'Nome completo do usuário',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'maria.silva@email.com',
    description: 'Endereço de e-mail do usuário',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'SenhaSegura123',
    description: 'Senha de acesso (mínimo de 8 caracteres)',
    minLength: 8,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({
    enum: UserType,
    example: Object.values(UserType)[0],
    description: 'Tipo de usuário no sistema',
  })
  @IsNotEmpty()
  @IsString()
  type: UserType;

  @ApiProperty({
    type: [String],
    example: ['85999999999'],
    description: 'Lista de telefones para contato',
  })
  @IsNotEmpty({ each: true })
  @IsString({ each: true })
  phones: string[];

  @ApiPropertyOptional({
    example: 'Rua das Flores, 123 - Centro',
    description: 'Endereço opcional do usuário',
  })
  @IsString()
  address?: string;
}
