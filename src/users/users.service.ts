import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
// import JWTService from '..auth/jwt/jwt.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersRepository } from './users.repository';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UsersRepository,
    // private readonly jwtService: JWTService,
  ) {}

  getHealthUserService(): string {
    return 'Users Service is healthy';
  }

  async createUser(user: CreateUserDto) {
    const userExists = await this.userRepository.findByEmail(user?.email || '');
    if (userExists) {
      throw new HttpException('User already exists', HttpStatus.CONFLICT);
    }
    return await this.userRepository.create(user);
  }

  async findAllUsers() {
    return await this.userRepository.findAll();
  }

  async findOneUser(id: string) {
    const user = await this.userRepository.findOne(id);

    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    return user;
  }

  async updateUser(id: string, updateUserDto: UpdateUserDto) {
    try {
      return await this.userRepository.update(id, updateUserDto);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
      }
      throw error;
    }
  }

  async removeUser(id: string) {
    try {
      return await this.userRepository.remove(id);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
      }
      throw error;
    }
  }
}
