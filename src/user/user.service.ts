import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {DeleteResult, UpdateResult} from "typeorm";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ){}

  createUser(createUserDto: CreateUserDto): Promise<User>{
    const user: User = new User();
    user.name = createUserDto.name;
    user.username = createUserDto.username;
    user.email = createUserDto.email;
    user.age = createUserDto.age;
    user.gender = createUserDto.gender;
    user.password = createUserDto.password;
    return this.userRepository.save(user);

  }

  findAllUser() : Promise<User[]> {
    return this.userRepository.find();
  }

  viewUser(id: number) {
    return this.userRepository.findOneBy({id});
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User> {
  const user = await this.userRepository.findOneBy({ id });

  if (!user) {
    throw new Error(`User with id ${id} not found`);
  }

  if (updateUserDto.name !== undefined) user.name = updateUserDto.name;
  if (updateUserDto.age !== undefined) user.age = updateUserDto.age;
  if (updateUserDto.email !== undefined) user.email = updateUserDto.email;
  if (updateUserDto.username !== undefined) user.username = updateUserDto.username;
  if (updateUserDto.password !== undefined) user.password = updateUserDto.password;

  return this.userRepository.save(user);
}

 removeUser(id: number): Promise<DeleteResult> {
  return this.userRepository.delete(id);
}
}
