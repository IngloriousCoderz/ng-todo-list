import { Component, inject } from '@angular/core';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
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
