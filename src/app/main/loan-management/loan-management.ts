import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Loan } from '../../models/loan.model';
import { LoanService } from '../../services/loan';
import { LoanDialog } from '../loan-dialog/loan-dialog';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';


@Component({
  selector: 'app-loan-management',
  templateUrl: './loan-management.html',
  styleUrls: ['./loan-management.scss'],
  standalone:false,
  //imports: [MatTableModule, MatIconModule, MatButtonModule, MatFormFieldModule]
})
export class LoanManagementComponent implements OnInit {
  displayedColumns: string[] = ['loanId', 'clientName', 'loanAmount', 'interestRate', 'term', 'status', 'actions'];
  dataSource: MatTableDataSource<Loan> | any;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private loanService: LoanService, public dialog: MatDialog) { }

  ngOnInit(): void {
    this.loanService.getLoans().subscribe(loans => {
      this.dataSource = new MatTableDataSource(loans);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openDialog(loan?: Loan): void {
    const dialogRef = this.dialog.open(LoanDialog, {
      width: '400px',
      data: loan ? { ...loan } : {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.loanId) {
          this.loanService.updateLoan(result).subscribe(() => this.ngOnInit());
        } else {
          this.loanService.addLoan(result).subscribe(() => this.ngOnInit());
        }
      }
    });
  }

  deleteLoan(loanId: number): void {
    this.loanService.deleteLoan(loanId).subscribe(() => this.ngOnInit());
  }
}

