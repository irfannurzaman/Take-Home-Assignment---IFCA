import {
  Inject,
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import type { IUserRepository } from '../../../domain/repositories/user.repository';
import { LoginDto } from '../../dto/auth.dto';

@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async execute(dto: LoginDto): Promise<{ accessToken: string }> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Email address not found');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.password || '',
    );
    if (!isPasswordValid) {
      throw new BadRequestException('Incorrect password');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
    };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}
