
import { OrderDetail } from '../../models/OrderDetail';
import { OrderDetailService } from '../../services/orderdetail.service';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item';
import { Order } from '../../models/Order';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-order-detail-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './orderdetail-edit.component.html'
})
export class OrderDetailEditComponent {
  detailForm: FormGroup;
  items: Item[] = [];

  constructor(
    private fb: FormBuilder,
    private itemService: ItemService,
    private dialogRef: MatDialogRef<OrderDetailEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { orderId: number, detail?: OrderDetail }
  ) {
    this.detailForm = this.fb.group({
      itemId: [data?.detail?.itemId || '', Validators.required],
      quantity: [data?.detail?.quantity || 1, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit() {
    this.itemService.getItems().subscribe(res => {
      this.items = res;
    });
  }

  save() {
    if (this.detailForm.invalid) return;

    const newDetail = {
      ...this.detailForm.value,
      orderId: this.data.orderId
    };

    this.dialogRef.close(newDetail);
  }

  close() {
    this.dialogRef.close();
  }
}