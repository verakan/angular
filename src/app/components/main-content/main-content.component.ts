import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookListComponent } from '../book-list/book-list.component';

@Component({
  selector: 'app-main-content',
  standalone: true,
  imports: [CommonModule, BookListComponent],
  templateUrl: './main-content.component.html',  
  styleUrls: ['./main-content.component.css']
})
export class MainContentComponent {
  @Input() selectedCategory: string = 'Все';
}