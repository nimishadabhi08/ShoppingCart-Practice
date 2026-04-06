import { Component, inject, signal } from '@angular/core';
import { cartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
 cartservice=inject(cartService);
 cartItem=this.cartservice.cartItem;


  ngOnInit() {
    debugger
    this.cartservice.getcart();
  }


 remove(removeId:any){
  this.cartservice.removeFromCart(removeId);
 }
  clear(){
  this.cartservice.clearCart();
  }
}
