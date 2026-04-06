import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { ParentListComponent } from './component/parent-list/parent-list.component';
import { CartComponent } from './component/cart/cart.component';
import { authguardGuard } from './authguard.guard';
import { ParentItemComponent } from './component/parent-item/parent-item.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'product',
        pathMatch:'full'
    },

    {
     path:'product',
     loadComponent:()=>import('./component/parent-list/parent-list.component').then(m=>m.ParentListComponent)
    },
    {
        path:'cart',
        loadComponent:()=>import('./component/cart/cart.component').then(m=>m.CartComponent),
    }
];
