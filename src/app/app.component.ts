import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddDeliveryComponent } from './components/add-delivery/add-delivery.component';
import { ListDeliveryComponent } from './components/list-delivery/list-delivery.component';

@Component({
  selector: 'app-root',
  imports: [AddDeliveryComponent,ListDeliveryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'delivery-system';
}
