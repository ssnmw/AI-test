import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ClientManagementComponent } from './client-management';
import { ClientService } from '../../services/client';
import { Client } from '../../models/client.model';
import { ClientDialog } from '../client-dialog/client-dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

describe('ClientManagementComponent', () => {
  let component: ClientManagementComponent;
  let fixture: ComponentFixture<ClientManagementComponent>;
  let clientService: jasmine.SpyObj<ClientService>;
  let dialog: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    const clientServiceSpy = jasmine.createSpyObj('ClientService', ['getClients', 'addClient', 'updateClient', 'deleteClient']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);

    await TestBed.configureTestingModule({
      declarations: [ClientManagementComponent],
      imports: [
        MatDialogModule,
        BrowserAnimationsModule,
        MatTableModule,
        MatFormFieldModule,
        MatInputModule
      ],
      providers: [
        { provide: ClientService, useValue: clientServiceSpy },
        { provide: MatDialog, useValue: dialogSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ClientManagementComponent);
    component = fixture.componentInstance;
    clientService = TestBed.inject(ClientService) as jasmine.SpyObj<ClientService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    const clients: Client[] = [
      { clientId: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '1234567890', address: '123 Main St' },
      { clientId: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '0987654321', address: '456 Oak Ave' }
    ];
    clientService.getClients.and.returnValue(of(clients));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open a dialog and add a new client', () => {
    const newClient = { name: 'New Client', email: 'new.client@example.com', phone: '1122334455', address: '789 Pine Ln' };
    const dialogRef = {
      afterClosed: () => of(newClient)
    } as MatDialogRef<ClientDialog>;

    dialog.open.and.returnValue(dialogRef);
    clientService.addClient.and.returnValue(of({ ...newClient, clientId: 3 }));
    spyOn(component, 'ngOnInit').and.callThrough();

    component.openDialog();

    expect(dialog.open).toHaveBeenCalledWith(ClientDialog, {
      width: '400px',
      data: {}
    });
    expect(clientService.addClient).toHaveBeenCalledWith(newClient as Client);
    expect(component.ngOnInit).toHaveBeenCalled();
  });
});
