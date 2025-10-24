import { Component, inject, OnInit } from '@angular/core';
import { TasksService } from '../services/tasks';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  private tasksService = inject(TasksService);
  tasks = this.tasksService.tasks;

  ngOnInit() {
    this.tasksService.get();
  }

  onToggleClick(id: number) {
    const task = this.tasksService.tasks().find((task) => task.id === id);
    this.tasksService.update(id, { completed: !task!.completed });
  }

  onDeleteClick(id: number) {
    this.tasksService.delete(id);
  }
}
