import { Injectable } from '@angular/core';
import { Delivery } from '../models/delivery.model';

@Injectable({
  providedIn: 'root',
})
export class DeliveryService {
  private deliveries: Delivery[] = [];

  getAll(): Delivery[] {
    return this.deliveries;
  }

  add(delivery: Delivery) {
    delivery.id = Date.now();
    this.deliveries.push(delivery);
  }

  delete(id: number) {
    this.deliveries = this.deliveries.filter(d => d.id !== id);
  }

  update(updated: Delivery) {
    const index = this.deliveries.findIndex(d => d.id === updated.id);
    if (index !== -1) this.deliveries[index] = updated;
  }
}
