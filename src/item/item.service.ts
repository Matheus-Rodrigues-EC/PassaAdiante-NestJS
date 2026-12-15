import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ItemsRepository } from './item.repository';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class ItemsService {
  constructor(private readonly itemRepository: ItemsRepository) {}

  getHealthItemService(): string {
    return 'Items Service is healthy';
  }

  private isPrismaNotFound(error: unknown): boolean {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    );
  }

  async createItem(createItemDto: CreateItemDto) {
    try {
      return await this.itemRepository.create(createItemDto);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          `Usuário com ID "${createItemDto.userId}" não encontrado.`,
        );
      }
      throw error;
    }
  }

  async findAllItems() {
    return await this.itemRepository.findAll();
  }

  async findOneItem(id: string) {
    const item = await this.itemRepository.findOne(id);

    if (!item) {
      throw new NotFoundException(`Item com ID "${id}" não encontrado.`);
    }

    return item;
  }

  async updateItem(id: string, item: UpdateItemDto) {
    try {
      return await this.itemRepository.update(id, item);
    } catch (error) {
      if (this.isPrismaNotFound(error)) {
        throw new NotFoundException(`Item com ID "${id}" não encontrado.`);
      }
      throw error;
    }
  }

  async removeItem(id: string) {
    try {
      return await this.itemRepository.remove(id);
    } catch (error) {
      if (this.isPrismaNotFound(error)) {
        throw new NotFoundException(`Item com ID "${id}" não encontrado.`);
      }
      throw error;
    }
  }
}
