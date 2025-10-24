import { Component, inject } from '@angular/core';
import { Tasks } from '../services/tasks';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  tasks = inject(Tasks);

  onToggleClick(id: number) {
    this.tasks.toggle(id);
  }

  onDeleteClick(id: number) {
    this.tasks.delete(id);
  }
}
