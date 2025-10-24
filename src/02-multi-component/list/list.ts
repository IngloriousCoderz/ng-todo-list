import { Component, input, output } from '@angular/core';
import { Task } from '../task';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  tasks = input.required<Task[]>();
  toggle = output<number>();
  delete = output<number>();

  onToggleClick(id: number) {
    this.toggle.emit(id);
  }

  onDeleteClick(id: number) {
    this.delete.emit(id);
  }
}
