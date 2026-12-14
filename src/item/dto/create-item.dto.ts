import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';
import {
  ItemCategory,
  ItemCondition,
  ItemAvailability,
} from '../../generated/prisma/enums.js';

export class CreateItemDto {
  @ApiProperty({
    example: 'clx1234567890abcdef',
    description: 'ID do usuário proprietário ou responsável pelo item',
  })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({
    example: 'Mochila escolar resistente',
    description: 'Nome ou título do item',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional({
    example: 'Mochila em ótimo estado, com zíperes funcionando perfeitamente',
    description: 'Descrição detalhada do item',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    enum: ItemCategory,
    example: Object.values(ItemCategory)[0],
    description: 'Categoria do item',
  })
  @IsNotEmpty()
  @IsEnum(ItemCategory)
  category: ItemCategory;

  @ApiProperty({
    enum: ItemCondition,
    example: Object.values(ItemCondition)[0],
    description: 'Estado de conservação do item',
  })
  @IsNotEmpty()
  @IsEnum(ItemCondition)
  condition: ItemCondition;

  @ApiProperty({
    enum: ItemAvailability,
    example: Object.values(ItemAvailability)[0],
    description: 'Status de disponibilidade do item',
  })
  @IsNotEmpty()
  @IsEnum(ItemAvailability)
  availability: ItemAvailability;
}
