import { Injectable } from '@nestjs/common';
import getPrisma from '../../../../lib/prisma';
import { AccountType } from '@prisma/client';

@Injectable()
export class AccountsService {
  async create(userId: string, data: { name: string; type: string; balance: number }) {
    return getPrisma().account.create({
      data: {
        name: data.name,
        type: data.type as AccountType,
        balance: data.balance,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return getPrisma().account.findMany({
      where: { userId },
    });
  }
}
