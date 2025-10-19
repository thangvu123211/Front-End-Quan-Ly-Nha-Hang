import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:3000'); // Node server
  }

  emitOrder(data: any) {
    this.socket.emit('orderPlaced', data);
  }

  onNewOrder(callback: (data: any) => void) {
    this.socket.on('newOrder', callback);
  }

  onOrderConfirmed(callback: (data: any) => void) {
    this.socket.on('orderConfirmed', callback);
  }

  emitOrderConfirmed(data: any) {
    this.socket.emit('orderConfirmed', data);
  }
}
