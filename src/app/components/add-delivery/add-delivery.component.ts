import { Component } from '@angular/core';
import { DeliveryService } from '../../services/delivery.service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-add-delivery',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-delivery.component.html',
  styleUrl: './add-delivery.component.css'
})
export class AddDeliveryComponent {
  name = '';
  phone = '';
  location = '';
  message = '';
  isSubmitting = false;

  constructor(private deliveryService: DeliveryService) {}

  add() {
    if (this.name && this.phone && this.location) {
      this.isSubmitting = true;
      
      // Simulate a brief loading state
      setTimeout(() => {
        this.deliveryService.add({
          id: 0,
          name: this.name,
          phone: this.phone,
          location: this.location,
          message: this.message?.trim() ? this.message : undefined
        });
        
        this.clearForm();
        this.isSubmitting = false;
        
        // Show success message (you could add a toast notification here)
        console.log('Delivery added successfully!');
      }, 1000);
    }
  }

  clearForm() {
    this.name = '';
    this.phone = '';
    this.location = '';
    this.message = '';
  }
}
