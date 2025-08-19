import { Component } from '@angular/core';
import { DeliveryService } from '../../services/delivery.service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-add-delivery',
  imports: [CommonModule,FormsModule],
  templateUrl: './add-delivery.component.html',
  styleUrl: './add-delivery.component.css'
})
export class AddDeliveryComponent {
  name = '';
  phone = '';
  location = '';

  constructor(private deliveryService: DeliveryService) {}

  add() {
    if (this.name && this.phone && this.location) {
      this.deliveryService.add({
        id: 0,
        name: this.name,
        phone: this.phone,
        location: this.location
      });
      this.name = this.phone = this.location = '';
    }
  }
    clearForm() {
    this.name = '';
    this.phone = '';
    this.location = '';
  }
}
