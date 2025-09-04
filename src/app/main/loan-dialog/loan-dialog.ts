import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Loan } from '../../models/loan.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loan-dialog',
  templateUrl: './loan-dialog.html',
  styleUrls: ['./loan-dialog.scss'],
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatSelectModule,
    CommonModule
  ]
})
export class LoanDialog implements OnInit {
  form!: FormGroup;
  clients: Client[] = [];

  constructor(
    public dialogRef: MatDialogRef<LoanDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Loan,
    private fb: FormBuilder,
    private clientService: ClientService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      loanId: [this.data.loanId],
      clientName: [this.data.clientName, Validators.required],
      loanAmount: [this.data.loanAmount, Validators.required],
      interestRate: [this.data.interestRate, Validators.required],
      term: [this.data.term, Validators.required],
      status: [this.data.status, Validators.required]
    });

    this.clientService.getClients().subscribe(clients => {
      this.clients = clients;
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  onSaveClick(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}

