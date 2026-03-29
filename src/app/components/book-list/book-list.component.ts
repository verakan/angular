import { Component, ViewContainerRef, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookService, SortField } from '../../services/book';
import { DialogService } from '../../services/dialog';
import { Book } from '../../mocks/books.mock';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements AfterViewInit {
  private bookService = inject(BookService);
  private dialogService = inject(DialogService);
  private viewContainerRef = inject(ViewContainerRef);
  
  // Подписываемся на сигналы из сервиса
  displayBooks = this.bookService.books;
  favoriteCount = this.bookService.favoriteCount;
  currentSortField = this.bookService.currentSortField;
  currentSortDirection = this.bookService.currentSortDirection;
  
  showSettings: boolean = false;
  searchQuery: string = '';

  ngAfterViewInit(): void {
    this.dialogService.setViewContainerRef(this.viewContainerRef);
  }

  trackByBookId(index: number, book: Book): number {
    return book.id;
  }

  openBookDetails(book: Book): void {
    this.bookService.selectBook(book);
    this.dialogService.openBookDetails(book);
  }

  sortBy(field: SortField): void {
    this.bookService.sortBy(field);
  }

  getSortIcon(field: SortField): string {
    if (this.currentSortField() !== field) return '';
    return this.currentSortDirection() === 'asc' ? '↑' : '↓';
  }

  toggleSettings(): void {
    this.showSettings = !this.showSettings;
  }

  resetFilters(): void {
    this.bookService.resetFilters();
    this.searchQuery = '';
  }
}