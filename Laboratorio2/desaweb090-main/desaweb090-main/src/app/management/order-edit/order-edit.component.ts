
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
  selector: 'app-order-edit',
    standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogActions,
    MatDialogContent,
    MatSelectModule
],
  templateUrl: './order-edit.component.html',
  styleUrls: ['./order-edit.component.css']
})
export class OrderEditComponent implements OnInit {
  orderForm!: FormGroup;
  persons: Person[] = [];

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    private personService: PersonService,
    private dialogRef: MatDialogRef<OrderEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Order | null
  ) {}

  ngOnInit(): void {
 
    this.orderForm = this.fb.group({
      personId: [this.data?.personId || '', Validators.required],
      number: [this.data?.number || '', Validators.required],
      createdBy: [this.data?.createdBy || 1],
      updatedBy: [this.data?.updatedBy || 1],
    });

    
    this.personService.getAll().subscribe(res => (this.persons = res));
  }

  save() {
    if (this.orderForm.invalid) return;

    const order: Order = {
      ...this.data,
      ...this.orderForm.value,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (this.data) {
     
    } else {
      this.orderService.addOrder(order).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error(err)
      });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
