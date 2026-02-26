import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.css']
})
export class MenuItemComponent {  // Убедитесь, что класс экспортируется
  @Input() menuItem: { id: number; label: string } = { id: 0, label: '' };

  onButtonClick(): void {
    console.log(`Кнопка "${this.menuItem.label}" была нажата!`);
  }
}