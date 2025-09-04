import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client';
import { ClientDialog } from '../client-dialog/client-dialog';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input'; // if you're using inputs
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-client-management',
  templateUrl: './client-management.html',
  styleUrls: ['./client-management.scss'],
  standalone:false
})
export class ClientManagementComponent implements OnInit {
  displayedColumns: string[] = ['clientId', 'name', 'email', 'phone', 'address', 'actions'];
  dataSource: MatTableDataSource<Client> | any;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private clientService: ClientService, public dialog: MatDialog) { }

  ngOnInit(): void {
    this.clientService.getClients().subscribe(clients => {
      this.dataSource = new MatTableDataSource(clients);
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

  openDialog(client?: Client): void {
    const dialogRef = this.dialog.open(ClientDialog, {
      width: '400px',
      data: client ? { ...client } : {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.clientId) {
          this.clientService.updateClient(result).subscribe(() => this.ngOnInit());
        } else {
          this.clientService.addClient(result).subscribe(() => this.ngOnInit());
        }
      }
    });
  }

  deleteClient(clientId: number): void {
    this.clientService.deleteClient(clientId).subscribe(() => this.ngOnInit());
  }
}

