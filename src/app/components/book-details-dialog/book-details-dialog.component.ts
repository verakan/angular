import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../mocks/books.mock';

@Component({
  selector: 'app-book-details-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details-dialog.component.html',
  styleUrls: ['./book-details-dialog.component.css']
})
export class BookDetailsDialogComponent {
  @Input() book!: Book;
  @Output() close = new EventEmitter<void>();

  getRatingStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }

  onClose(): void {
    this.close.emit();
  }
}