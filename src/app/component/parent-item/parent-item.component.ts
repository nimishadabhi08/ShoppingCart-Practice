import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-parent-item',
  imports: [],
  standalone:true,
  templateUrl: './parent-item.component.html',
  styleUrl: './parent-item.component.css'
})
export class ParentItemComponent {
  @Input() product:any;
  @Output() add=new EventEmitter<any>();
}
