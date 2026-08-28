import { Injectable, NotFoundException } from '@nestjs/common';
import { Loan } from './loans.interface.js';
import { CreateLoansDto } from './dto/create-loans.dto.js';

@Injectable()
export class LoansService {
  private loans: Loan[] = [
    { id: 1, student: 'pipe', equipment: 'pc', status: 'borrowed' },
    { id: 2, student: 'santi', equipment: 'libro', status: 'returned' },
  ];

  getAllLoans(status?: string): Loan[] {
    if (!status) {
      return this.loans;
    }
    return this.loans.filter((loan) => loan.status === status);
  }

  findOne(id: number): Loan {
    const loan = this.loans.find((currentLoan) => currentLoan.id === id);

    if (!loan) {
      throw new NotFoundException(`Loan with id ${id} was not found`);
    }

    return loan;
  }

  create(createLoansDto: CreateLoansDto): Loan {
    const newLoan: Loan = {
      id: this.loans.length + 1,
      student: createLoansDto.student,
      equipment: createLoansDto.equipment,
      status: 'borrowed',
    };

    this.loans.push(newLoan);
    return newLoan;
  }

  remove(id: number): Loan {
    const loan = this.findOne(id);
    this.loans = this.loans.filter((currentLoan) => currentLoan.id !== id);
    return loan;
  }

  returnLoan(id: number): Loan {
    const loan = this.findOne(id);
    loan.status = 'returned';
    return loan;
  }
}