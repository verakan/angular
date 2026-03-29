import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MenuItemComponent],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  private bookService = inject(BookService);
  
  categories: string[] = [
    'Все',
    'Фентези',
    'Классика',
    'Детектив',
    'IT-образование',
    'Ужасы',
    'Фантастика',
    'Антиутопия',
    'Роман'
  ];
  
  get selectedCategory(): string {
    return this.bookService.currentCategory();
  }

  selectCategory(category: string): void {
    this.bookService.filterByCategory(category);
    console.log(`Выбран жанр: ${category}`);
  }
}