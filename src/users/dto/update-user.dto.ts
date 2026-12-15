import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { UserType } from '../../generated/prisma/enums.js';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiPropertyOptional({
    example: 'Maria Silva',
    description: 'Nome completo do usuário',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional({
    example: 'maria.silva@email.com',
    description: 'Endereço de e-mail do usuário',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional({
    example: 'NovaSenha123',
    description: 'Nova senha de acesso (mínimo de 8 caracteres)',
    minLength: 8,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({
    enum: UserType,
    example: Object.values(UserType)[0],
    description: 'Tipo de usuário no sistema',
  })
  @IsNotEmpty()
  @IsString()
  type: UserType;

  @ApiPropertyOptional({
    type: [String],
    example: ['85999999999'],
    description: 'Lista de telefones para contato',
  })
  @IsNotEmpty({ each: true })
  @IsString({ each: true })
  phones: string[];

  @ApiPropertyOptional({
    example: 'Rua das Flores, 123 - Centro',
    description: 'Endereço do usuário',
  })
  @IsString()
  address?: string;

  @ApiPropertyOptional({
    example: '2026-12-14T11:00:00.000Z',
    description: 'Data de criação do registro',
  })
  @IsNotEmpty()
  @IsDate()
  createdAt: Date;

  @ApiPropertyOptional({
    example: '2026-12-14T11:00:00.000Z',
    description: 'Data da última atualização',
  })
  @IsNotEmpty()
  @IsDate()
  updatedAt: Date;
}
