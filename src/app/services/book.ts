import { Injectable, signal, computed, WritableSignal } from '@angular/core';
import { Book, BOOKS_MOCK } from '../mocks/books.mock';

export type SortField = 'title' | 'year' | 'rating' | 'author';
export type SortDirection = 'asc' | 'desc';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private allBooks: Book[] = BOOKS_MOCK;
  
  private selectedBookSignal: WritableSignal<Book | null> = signal(null);
  private favoriteIdsSignal: WritableSignal<Set<number>> = signal(new Set());
  private categoryFilterSignal: WritableSignal<string> = signal('Все');
  private sortFieldSignal: WritableSignal<SortField> = signal('title');
  private sortDirectionSignal: WritableSignal<SortDirection> = signal('asc');
  
  public books = computed(() => {
    let result = [...this.allBooks];
    
    if (this.categoryFilterSignal() !== 'Все') {
      result = result.filter(book => book.genre === this.categoryFilterSignal());
    }
    
    const field = this.sortFieldSignal();
    const direction = this.sortDirectionSignal();
    
    result.sort((a, b) => {
      let comparison = 0;
      if (field === 'title') {
        comparison = a.title.localeCompare(b.title, 'ru');
      } else if (field === 'author') {
        comparison = a.author.localeCompare(b.author, 'ru');
      } else if (field === 'year') {
        comparison = a.year - b.year;
      } else if (field === 'rating') {
        comparison = a.rating - b.rating;
      }
      return direction === 'asc' ? comparison : -comparison;
    });
    
    return result;
  });
  
  public selectedBook = this.selectedBookSignal.asReadonly();
  public favoriteIds = this.favoriteIdsSignal.asReadonly();
  public currentCategory = this.categoryFilterSignal.asReadonly();
  public currentSortField = this.sortFieldSignal.asReadonly();
  public currentSortDirection = this.sortDirectionSignal.asReadonly();
  public favoriteCount = computed(() => this.favoriteIdsSignal().size);
  public genres = computed(() => {
    const genres = new Set(this.allBooks.map(book => book.genre));
    return ['Все', ...Array.from(genres).sort()];
  });
  
  selectBook(book: Book | null): void {
    this.selectedBookSignal.set(book);
  }
  
  isFavorite(bookId: number): boolean {
    return this.favoriteIdsSignal().has(bookId);
  }
  
  toggleFavorite(bookId: number): void {
    const currentFavorites = this.favoriteIdsSignal();
    const newFavorites = new Set(currentFavorites);
    
    if (newFavorites.has(bookId)) {
      newFavorites.delete(bookId);
    } else {
      newFavorites.add(bookId);
    }
    
    this.favoriteIdsSignal.set(newFavorites);
  }
  
  filterByCategory(category: string): void {
    this.categoryFilterSignal.set(category);
  }
  
  sortBy(field: SortField): void {
    if (this.sortFieldSignal() === field) {
      this.sortDirectionSignal.set(this.sortDirectionSignal() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortFieldSignal.set(field);
      this.sortDirectionSignal.set('asc');
    }
  }
  
  resetFilters(): void {
    this.categoryFilterSignal.set('Все');
    this.sortFieldSignal.set('title');
    this.sortDirectionSignal.set('asc');
  }
}