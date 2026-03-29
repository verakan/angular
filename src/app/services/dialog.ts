import { Injectable, ViewContainerRef, ComponentRef } from '@angular/core';
import { BookDetailsDialogComponent } from '../components/book-details-dialog/book-details-dialog.component';
import { Book } from '../mocks/books.mock';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  private viewContainerRef: ViewContainerRef | null = null;
  private dialogRef: ComponentRef<BookDetailsDialogComponent> | null = null;

  setViewContainerRef(vcr: ViewContainerRef): void {
    this.viewContainerRef = vcr;
  }

  openBookDetails(book: Book): void {
    if (!this.viewContainerRef) {
      console.error('ViewContainerRef не установлен');
      return;
    }

    this.closeDialog();

    this.dialogRef = this.viewContainerRef.createComponent(BookDetailsDialogComponent);
    this.dialogRef.instance.book = book;
    
    this.dialogRef.instance.close.subscribe(() => {
      this.closeDialog();
    });
  }

  closeDialog(): void {
    if (this.dialogRef) {
      this.dialogRef.destroy();
      this.dialogRef = null;
    }
  }
}