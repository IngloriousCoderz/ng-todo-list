import { Component, inject } from '@angular/core';
import { Form } from './form/form';
import { List } from './list/list';
import { TasksService } from './services/tasks';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Form, List],
})
export class App {
  tasks = inject(TasksService);

  onAdd(text: string) {
    this.tasks.add(text);
  }

  onToggle(id: number) {
    this.tasks.toggle(id);
  }

  onDelete(id: number) {
    this.tasks.delete(id);
  }
}
