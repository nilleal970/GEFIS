import { Injectable } from '@nestjs/common';
import getPrisma from '../../../../lib/prisma';

@Injectable()
export class TransactionsService {
  async findAll(accountId: string) {
    return getPrisma().transaction.findMany({
      where: { accountId },
      orderBy: { date: 'desc' },
    });
  }

  async create(data: any) {
    return getPrisma().transaction.create({ data });
  }
}
