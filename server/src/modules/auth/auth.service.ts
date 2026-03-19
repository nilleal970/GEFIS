import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import getPrisma from '../../../../lib/prisma';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(email: string, pass: string, name: string) {
    const hashedPassword = await bcrypt.hash(pass, 10);
    return getPrisma().user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });
  }

  async login(email: string, pass: string) {
    const user = await getPrisma().user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(pass, user.password))) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
