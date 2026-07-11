import { AuthCredDto } from './dto/auth-cred.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersRepository } from './users.repository';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './auth-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private jwtService: JwtService,

  ) { }

  async signUp(authCredDto: AuthCredDto): Promise<void> {
    return this.usersRepository.createUser(authCredDto);
  }

  async signIn(authCredDto: AuthCredDto): Promise<{accessToken :string}> {
    const { username, password } = authCredDto
    const user = await this.usersRepository.findOne({
      where: {
        username,
      },
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      const payload:JwtPayload = { username };
      const accessToken: string = await this.jwtService.sign(payload);
      return { accessToken }
    }
    else {
      throw new UnauthorizedException('Please check your cred')

    }
  }

  
}