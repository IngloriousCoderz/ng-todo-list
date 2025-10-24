import { Component, inject } from '@angular/core';
import { TasksService } from '../services/tasks';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  tasksService = inject(TasksService);
  tasks = this.tasksService.tasks;

  onToggleClick(id: number) {
    this.tasksService.toggle(id);
  }

  onDeleteClick(id: number) {
    this.tasksService.delete(id);
  }
}
