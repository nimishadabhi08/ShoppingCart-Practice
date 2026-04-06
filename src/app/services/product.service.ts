import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { product } from '../Model/model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  apiUrl="http://localhost:3000/product"
  constructor(private http:HttpClient) { }

  getProduct():Observable<product[]>{
    return this.http.get<product[]>(`${this.apiUrl}`);
  }

}
