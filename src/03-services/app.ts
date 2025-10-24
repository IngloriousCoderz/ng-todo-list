import { Component, inject } from '@angular/core';
import { Form } from './components/form/form.component';
import { List } from './components/list/list.component';
import { TasksService } from './services/tasks.service';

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
