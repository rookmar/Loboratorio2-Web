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

import { Item } from '../../models/item';
import { ItemService } from '../../services/item.service';
import { ItemDialogComponent } from '../../management/item-edit/item-edit.component';

@Component({
  selector: 'app-items',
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
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
  

})
export class ItemsComponent implements OnInit {
  displayedColumns: string[] = [
    'id',
    'name',
    'price',
    'createdBy',
    'createdAt',
    'updatedBy',
    'updatedAt',
    'action'
  ];
  dataSource = new MatTableDataSource<Item>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private itemService: ItemService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.itemService.getItems().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

openDialog(item?: Item): void {
  const dialogRef = this.dialog.open(ItemDialogComponent, {
    width: '400px',
    data: item ? { ...item } : null
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      if (item) {
        // update
        this.itemService.updateItem(item.id!, result).subscribe(() => this.loadItems());
      } else {
        // create
        this.itemService.addItem(result).subscribe(() => this.loadItems());
      }
    }
  });
}

  delete(id: number): void {
    if (confirm('Are you sure to delete this item?')) {
      this.itemService.deleteItem(id).subscribe(() => {
        this.loadItems();
      });
    }
  }
}
