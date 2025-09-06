
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/Order';
import { OrderEditComponent } from '../../management/order-edit/order-edit.component';

import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PersonEditComponent } from '../../management/person-edit/person-edit.component';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { OrderDetailEditComponent } from '../../management/orderdetail-edit/orderdetail-edit.component';
import { Console } from 'console';

@Component({
  selector: 'app-order',
    standalone: true,
    imports: [
     CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatTooltipModule,
    MatIconModule
  ],
  templateUrl: './order.component.html'
})
export class OrderComponent implements OnInit {
  
  displayedColumns: string[] = ['id', 'person', 'orderDate', 'actions'];
  dataSource = new MatTableDataSource<Order>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private orderService: OrderService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders().subscribe(res => {
      this.dataSource.data = res;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  addOrder() {
    const dialogRef = this.dialog.open(OrderEditComponent, { width: '600px' });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadOrders();
    });
  }

  addDetail(order: Order) {
    const dialogRef = this.dialog.open(OrderDetailEditComponent, {
      width: '500px',
      data: order
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadOrders();
    });
  }
}
