import { Routes } from '@angular/router';
import { PersonComponent } from './pages/person/person.component';
import { ItemsComponent } from './pages/item/item.component';
import { OrderComponent } from './pages/order/order.component';
import { Component } from '@angular/core';
import { OrderDetailEditComponent } from './management/orderdetail-edit/orderdetail-edit.component';
import { OrderDetail } from './models/OrderDetail';
import { OrderEditComponent } from './pages/orderdetail/orderdetail.component';

export const routes: Routes = [
    { path: '', redirectTo: '/', pathMatch: 'full' },
    { path: 'persons', component: PersonComponent },
    { path: 'items', component: ItemsComponent},
    { path: 'orders', component: OrderComponent},
    {path: 'orderdetails', component: OrderEditComponent}

];
