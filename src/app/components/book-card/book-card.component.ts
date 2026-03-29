import { 
  Component, Input, HostBinding, HostListener, Output, EventEmitter, inject 
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../mocks/books.mock';
import { BookService } from '../../services/book';
import { DialogService } from '../../services/dialog';
import { IfHighRatingDirective } from '../../directives/if-high-rating';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule, IfHighRatingDirective],
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css']
})
export class BookCardComponent {
  @Input() book!: Book;
  @Output() cardClick = new EventEmitter<Book>();
  
  private bookService = inject(BookService);
  private dialogService = inject(DialogService);
  
  @HostBinding('class.hovered') isHovered = false;
  @HostBinding('class.selected') isSelected = false;
  
  @HostListener('mouseenter') onMouseEnter() {
    this.isHovered = true;
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.isHovered = false;
  }
  
  @HostListener('click') onClick() {
    this.isSelected = !this.isSelected;
    this.cardClick.emit(this.book);  // Отправляем событие наверх
  }
  
  get isFavorite(): boolean {
    return this.bookService.isFavorite(this.book.id);
  }
  
  getRatingStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }
  
  onToggleFavorite(event: Event): void {
    event.stopPropagation();
    this.bookService.toggleFavorite(this.book.id);
  }
}