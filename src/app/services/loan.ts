import { Injectable } from '@angular/core';
import { Loan } from '../models/loan.model';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  private loans: Loan[] = [
    { loanId: 1, clientName: 'John Doe', loanAmount: 10000, interestRate: 5, term: 12, status: 'Active' },
    { loanId: 2, clientName: 'Jane Smith', loanAmount: 25000, interestRate: 4.5, term: 24, status: 'Paid Off' },
    { loanId: 3, clientName: 'Peter Jones', loanAmount: 5000, interestRate: 6, term: 6, status: 'Active' },
  ];

  constructor() { }

  getLoans(): Observable<Loan[]> {
    return of(this.loans);
  }

  addLoan(loan: Loan): Observable<Loan> {
    loan.loanId = this.loans.length + 1;
    this.loans.push(loan);
    return of(loan);
  }

  updateLoan(updatedLoan: Loan): Observable<Loan> {
    const index = this.loans.findIndex(loan => loan.loanId === updatedLoan.loanId);
    this.loans[index] = updatedLoan;
    return of(updatedLoan);
  }

  deleteLoan(loanId: number): Observable<any> {
    this.loans = this.loans.filter(loan => loan.loanId !== loanId);
    return of(null);
  }
}

