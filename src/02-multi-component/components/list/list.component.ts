import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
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
