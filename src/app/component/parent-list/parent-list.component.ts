import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { cartService } from '../../services/cart.service';
import { ParentItemComponent } from '../parent-item/parent-item.component';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-parent-list',
  imports: [ParentItemComponent,CartComponent],
  standalone:true,
  templateUrl: './parent-list.component.html',
  styleUrl: './parent-list.component.css'
})
export class ParentListComponent {

product:any[]=[];

constructor(private ps:ProductService,private cart:cartService){
  this.ps.getProduct().subscribe((result)=>{
  this.product=result;
  })
}
addtocart(product:any){
  debugger
 this.cart.addtocart(product);
}
}