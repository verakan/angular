import { Component, Input, OnChanges, SimpleChanges, ViewContainerRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookCardComponent } from '../book-card/book-card.component';
import { BOOKS_MOCK, Book } from '../../mocks/books.mock';
import { DialogService } from '../../services/dialog';  // ← без .service

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnChanges, AfterViewInit {
  @Input() selectedCategory: string = 'Все';
  
  private originalBooks: Book[] = BOOKS_MOCK;
  displayBooks: Book[] = [...BOOKS_MOCK];
  
  sortAscending: boolean = true;
  showSettings: boolean = false;

  constructor(
    private dialogService: DialogService,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngAfterViewInit(): void {
    this.dialogService.setViewContainerRef(this.viewContainerRef);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedCategory']) {
      this.filterByCategory(this.selectedCategory);
    }
  }

  trackByBookId(index: number, book: Book): number {
    return book.id;
  }

  openBookDetails(book: Book): void {
    console.log('Клик по книге:', book.title);
    this.dialogService.openBookDetails(book);
  }

  filterByCategory(category: string): void {
    if (category === 'Все') {
      this.displayBooks = [...this.originalBooks];
    } else {
      this.displayBooks = this.originalBooks.filter(book => book.genre === category);
    }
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