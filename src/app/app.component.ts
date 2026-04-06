import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentListComponent } from './component/parent-list/parent-list.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'shoppingCart';
}
