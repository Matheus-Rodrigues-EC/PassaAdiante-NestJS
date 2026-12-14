import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrdersRepository } from './orders.repository';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class OrdersService {
  constructor(private readonly orderRepository: OrdersRepository) {}

  getHealthOrderService(): string {
    return 'Orders Service is healthy';
  }

  private isPrismaNotFound(error: unknown): boolean {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    );
  }

  async create(createOrderDto: CreateOrderDto) {
    try {
      return await this.orderRepository.create(createOrderDto);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        (error.code === 'P2025' || error.code === 'P2003')
      ) {
        throw new NotFoundException(
          'Usuário ou item informado não encontrado para o pedido.',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.orderRepository.findAll();
  }

  async findOne(id: string) {
    const order = await this.orderRepository.findOne(id);

    if (!order) {
      throw new NotFoundException(`Pedido com ID "${id}" não encontrado.`);
    }

    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto) {
    try {
      return await this.orderRepository.update(id, updateOrderDto);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Pedido com ID "${id}" não encontrado.`);
        }
        if (error.code === 'P2003') {
          throw new NotFoundException(
            'Usuário ou item informado não encontrado para atualizar o pedido.',
          );
        }
      }
      throw error;
    }
  }
  
  async remove(id: string) {
    try {
      return await this.orderRepository.remove(id);
    } catch (error) {
      if (this.isPrismaNotFound(error)) {
        throw new NotFoundException(`Pedido com ID "${id}" não encontrado.`);
      }
      throw error;
    }
  }
}
