import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookCardComponent } from '../book-card/book-card.component';
import { BOOKS_MOCK, Book } from '../../mocks/books.mock';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnChanges {
  @Input() selectedCategory: string = 'Все'; 
  
  private originalBooks: Book[] = BOOKS_MOCK;
  displayBooks: Book[] = [...BOOKS_MOCK];
  
  sortAscending: boolean = true;
  showSettings: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedCategory']) {
      this.filterByCategory(this.selectedCategory);
    }
  }

  trackByBookId(index: number, book: Book): number {
    return book.id;
  }


  filterByCategory(category: string): void {
    console.log('Фильтрация по категории:', category);
    
    if (category === 'Все') {
      this.displayBooks = [...this.originalBooks];
    } else {
      this.displayBooks = this.originalBooks.filter(book => 
        book.genre === category
      );
    }
    
    console.log('Найдено книг:', this.displayBooks.length);
    this.sortBooks(); 
  }

  toggleSort(): void {
    this.sortAscending = !this.sortAscending;
    this.sortBooks();
  }

  private sortBooks(): void {
    this.displayBooks = [...this.displayBooks].sort((a, b) => {
      const comparison = a.title.localeCompare(b.title);
      return this.sortAscending ? comparison : -comparison;
    });
  }

  toggleSettings(): void {
    this.showSettings = !this.showSettings;
  }

  sortByYear(): void {
    this.displayBooks = [...this.displayBooks].sort((a, b) => {
      return this.sortAscending ? a.year - b.year : b.year - a.year;
    });
  }
}