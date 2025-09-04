import { Component, OnInit } from '@angular/core';
import { LoanService } from '../../services/loan';
import { Loan } from '../../models/loan.model';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-report-view',
  templateUrl: './report-view.html',
  styleUrls: ['./report-view.scss'],
  imports: [MatIconModule, MatListModule],
  standalone: true
})
export class ReportViewComponent implements OnInit {

  loans: Loan[] = [];

  constructor(private loanService: LoanService) { }

  ngOnInit(): void {
    this.loanService.getLoans().subscribe(loans => {
      this.loans = loans;
    });
  }

  generateLoanListPdf() {
    const doc = new jsPDF();

    const head = [['Loan ID', 'Client Name', 'Loan Amount', 'Interest Rate', 'Term', 'Status']];
    const data = this.loans.map(loan => [
      loan.loanId,
      loan.clientName,
      loan.loanAmount,
      loan.interestRate,
      loan.term,
      loan.status
    ]);

    autoTable(doc, {
      head: head,
      body: data,
    });

    doc.save('loan-list.pdf');
  }
}