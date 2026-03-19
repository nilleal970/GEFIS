import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('accounts')
@UseGuards(JwtAuthGuard)
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  @Post()
  create(@Request() req: any, @Body() createAccountDto: { name: string; type: string; balance: number }) {
    return this.accountsService.create(req.user.sub, createAccountDto);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.accountsService.findAll(req.user.sub);
  }
}
