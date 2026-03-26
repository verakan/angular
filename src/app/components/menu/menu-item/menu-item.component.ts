import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.css']
})
export class MenuItemComponent {
  @Input() category: string = '';
  @Input() isActive: boolean = false;
  @Output() onSelect = new EventEmitter<void>();

  handleClick(): void {
    this.onSelect.emit();
  }
}