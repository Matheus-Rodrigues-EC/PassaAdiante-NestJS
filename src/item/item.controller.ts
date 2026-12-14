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
import { ItemsService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@ApiTags('items')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemService: ItemsService) {}

  @Post('/create')
  @HttpCode(201)
  @ApiOperation({
    summary: 'Criar item',
    description: 'Cadastra um novo item no sistema.',
  })
  @ApiBody({ type: CreateItemDto })
  @ApiResponse({ status: 201, description: 'Item criado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados de entrada inválidos.' })
  @ApiResponse({
    status: 404,
    description: 'Usuário informado não encontrado.',
  })
  create(@Body() item: CreateItemDto) {
    return this.itemService.createItem(item);
  }

  @Get('/list')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Listar itens',
    description: 'Retorna a lista de itens cadastrados.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de itens retornada com sucesso.',
  })
  findAll() {
    return this.itemService.findAllItems();
  }

  @Get(':id')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Buscar item por ID',
    description: 'Retorna os dados de um item específico pelo ID.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do item' })
  @ApiResponse({ status: 200, description: 'Item encontrado.' })
  @ApiResponse({ status: 404, description: 'Item não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.itemService.findOneItem(id);
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Atualizar item',
    description: 'Atualiza parcialmente os dados de um item existente.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do item' })
  @ApiBody({ type: UpdateItemDto })
  @ApiResponse({ status: 200, description: 'Item atualizado com sucesso.' })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos para atualização.',
  })
  @ApiResponse({ status: 404, description: 'Item não encontrado.' })
  update(@Param('id') id: string, @Body() item: UpdateItemDto) {
    return this.itemService.updateItem(id, item);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({
    summary: 'Remover item',
    description: 'Remove um item do sistema pelo ID.',
  })
  @ApiParam({ name: 'id', description: 'Identificador único do item' })
  @ApiResponse({ status: 204, description: 'Item removido com sucesso.' })
  @ApiResponse({ status: 404, description: 'Item não encontrado.' })
  remove(@Param('id') id: string) {
    return this.itemService.removeItem(id);
  }
}
