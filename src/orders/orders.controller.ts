import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiResponse,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('/create')
  @HttpCode(201)
  @ApiOperation({
    summary: 'Criar pedido',
    description: 'Registra um novo pedido vinculado a um usuário e a um item.',
  })
  @ApiBody({ type: CreateOrderDto })
  @ApiResponse({ status: 201, description: 'Pedido criado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados de entrada inválidos.' })
  @ApiResponse({
    status: 404,
    description: 'Usuário ou item informado não encontrado.',
  })
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Get('/list')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Listar pedidos',
    description: 'Retorna a lista de pedidos cadastrados.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pedidos retornada com sucesso.',
  })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Buscar pedido por ID',
    description: 'Retorna os dados de um pedido específico pelo ID.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do pedido' })
  @ApiResponse({ status: 200, description: 'Pedido encontrado.' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Atualizar pedido',
    description:
      'Atualiza parcialmente os dados ou o status de um pedido existente.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do pedido' })
  @ApiBody({ type: UpdateOrderDto })
  @ApiResponse({ status: 200, description: 'Pedido atualizado com sucesso.' })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos para atualização.',
  })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado.' })
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({
    summary: 'Remover pedido',
    description: 'Remove um pedido do sistema pelo ID.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do pedido' })
  @ApiResponse({ status: 204, description: 'Pedido removido com sucesso.' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado.' })
  remove(@Param('id') id: string) {
    return this.ordersService.remove(id);
  }
}
