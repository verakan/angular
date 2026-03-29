import { Component, Input, Output, EventEmitter, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../mocks/books.mock';
import { DialogService } from '../../services/dialog';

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
  
  private dialogService = inject(DialogService);
  
  @HostListener('document:keydown.escape')
  onEscapePress(): void {
    this.onClose();
  }
  
  // Закрытие по клику на overlay
  onOverlayClick(): void {
    this.onClose();
  }
  
  // Остановка всплытия клика по контейнеру
  onContainerClick(event: Event): void {
    event.stopPropagation();
  }
  
  onClose(): void {
    this.close.emit();
  }

  getRatingStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }
}