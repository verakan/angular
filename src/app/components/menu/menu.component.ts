import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItemComponent } from './menu-item/menu-item.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MenuItemComponent],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  @Output() categorySelected = new EventEmitter<string>();  
  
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
  
  selectedCategory: string = 'Все';

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.categorySelected.emit(category);  
    console.log('Выбрана категория:', category);
  }
}