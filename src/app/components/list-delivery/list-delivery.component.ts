import { Component, OnInit } from '@angular/core';
import { DeliveryService } from '../../services/delivery.service';
import { Delivery } from '../../models/delivery.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-delivery',
  templateUrl: './list-delivery.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ListDeliveryComponent implements OnInit {
  deliveries: Delivery[] = [];
  editingId: number | null = null;
  editModel: Delivery = { id: 0, name: '', phone: '', location: '', message: '' };

  constructor(private deliveryService: DeliveryService) {}

  ngOnInit(): void {
    this.refresh();
  }

  delete(id: number) {
    this.deliveryService.delete(id);
    this.refresh();
  }

  edit(delivery: Delivery) {
    this.editingId = delivery.id;
    this.editModel = { ...delivery }; // shallow copy
  }

  update() {
    this.deliveryService.update(this.editModel);
    this.editingId = null;
    this.refresh();
  }

  cancelEdit() {
    this.editingId = null;
  }

  refresh() {
    this.deliveries = this.deliveryService.getAll();
  }

  trackByDeliveryId(index: number, delivery: Delivery): number {
    return delivery.id;
  }
}
