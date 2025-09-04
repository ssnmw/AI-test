import { Injectable } from '@angular/core';
import { Client } from '../models/client.model';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private clients: Client[] = [
    { clientId: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890', address: '123 Main St' },
    { clientId: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '098-765-4321', address: '456 Oak Ave' },
    { clientId: 3, name: 'Peter Jones', email: 'peter.jones@example.com', phone: '555-555-5555', address: '789 Pine Ln' },
  ];

  constructor() { }

  getClients(): Observable<Client[]> {
    return of(this.clients);
  }

  addClient(client: Client): Observable<Client> {
    client.clientId = this.clients.length + 1;
    this.clients.push(client);
    return of(client);
  }

  updateClient(updatedClient: Client): Observable<Client> {
    const index = this.clients.findIndex(client => client.clientId === updatedClient.clientId);
    this.clients[index] = updatedClient;
    return of(updatedClient);
  }

  deleteClient(clientId: number): Observable<any> {
    this.clients = this.clients.filter(client => client.clientId !== clientId);
    return of(null);
  }
}

