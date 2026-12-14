import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { OrderStatus } from '../../generated/prisma/enums.js';

export class CreateOrderDto {
  @ApiProperty({
    example: 'clx1234567890user',
    description: 'ID do usuário que está realizando o pedido',
  })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({
    example: 'clx1234567890item',
    description: 'ID do item solicitado no pedido',
  })
  @IsNotEmpty()
  @IsString()
  itemId: string;

  @ApiProperty({
    enum: OrderStatus,
    example: Object.values(OrderStatus)[0],
    description: 'Status inicial do pedido',
  })
  @IsNotEmpty()
  @IsEnum(OrderStatus)
  status: OrderStatus;
}
