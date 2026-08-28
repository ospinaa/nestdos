import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CreateLoansDto } from './dto/create-loans.dto.js';
import { LoansService } from './loans.service.js';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  getAllLoans(@Query('status') status?: string) {
    return this.loansService.getAllLoans(status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.loansService.findOne(Number(id));
  }

  @Post()
  create(@Body() createLoansDto: CreateLoansDto) {
    return this.loansService.create(createLoansDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.loansService.remove(Number(id));
  }

  @Patch(':id/return')
  returnLoan(@Param('id') id: string) {
    return this.loansService.returnLoan(Number(id));
  }
}