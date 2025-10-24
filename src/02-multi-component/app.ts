import { Component, signal } from '@angular/core';
import { Form } from './components/form/form.component';
import { List } from './components/list/list.component';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Form, List],
})
export class App {
  tasks = signal<Task[]>([
    { id: 1, text: 'Learn Angular', completed: true },
    { id: 2, text: 'Pass job interview', completed: false },
    { id: 3, text: 'Forget everything' },
  ]);

  onAdd(text: string) {
    this.tasks.update((tasks) => {
      const maxId = tasks.length ? tasks[tasks.length - 1].id : 0;
      const newTask = { id: maxId + 1, text };
      return [...tasks, newTask];
    });
  }

  onToggle(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  onDelete(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
