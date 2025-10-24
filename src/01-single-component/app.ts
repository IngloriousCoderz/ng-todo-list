import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormsModule],
})
export class App {
  value = '';

  tasks = signal([
    { id: 1, text: 'Learn Angular', completed: true },
    { id: 2, text: 'Pass job interview', completed: false },
    { id: 3, text: 'Forget everything' },
  ]);

  onSubmit() {
    this.tasks.update((tasks) => {
      const maxId = tasks.length ? tasks[tasks.length - 1].id : 0;
      const newTask = { id: maxId + 1, text: this.value };
      return [...tasks, newTask];
    });
    this.value = '';
  }

  onToggleClick(id: number) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  onDeleteClick(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
