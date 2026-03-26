import { Component, Input, ContentChild, TemplateRef, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../mocks/books.mock';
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
  
  @ContentChild('customContent') customContent!: TemplateRef<any>;
  
  get hasCustomContent(): boolean {
    return !!this.customContent;
  }

  getRatingStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }

  onCardClick(): void {
    this.cardClick.emit(this.book);
  }
}