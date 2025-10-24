import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  tasks = signal<Task[]>([
    { id: 1, text: 'Learn Angular', completed: true },
    { id: 2, text: 'Pass job interview', completed: false },
    { id: 3, text: 'Forget everything' },
  ]);

  add(text: string) {
    this.tasks.update((tasks) => {
      const maxId = tasks.length ? tasks[tasks.length - 1].id : 0;
      const newTask = { id: maxId + 1, text };
      return [...tasks, newTask];
    });
  }

  toggle(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  delete(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
