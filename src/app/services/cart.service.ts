import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { product } from '../Model/model';

@Injectable({
  providedIn: 'root'
})
export class cartService {
  cartUrl="http://localhost:3000/cart";
  private _cartItem=signal<any[]>([]);
  cartItem=this._cartItem.asReadonly();

  constructor(private http:HttpClient) { }

   getcart(){
   this.http.get<any[]>(this.cartUrl).subscribe(item=>{
      this._cartItem.set(item);
   })
   }
   addtocart(prodcut:any){
    this.http.post(this.cartUrl,prodcut).subscribe(item=>{
      this.getcart();
    })
   }
   removeFromCart(id:number){
    this.http.delete(`${this.cartUrl}/${id}`).subscribe(item=>{
       this.getcart();
    })
   }
   clearCart(){
    this.http.get<any[]>(this.cartUrl).subscribe(items=>{
     items.forEach((i:any)=>{
        this.http.delete(`${this.cartUrl}/${i.id}`).subscribe();
      });
      this._cartItem.set([]);
    })
   }
}
