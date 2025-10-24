import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  imports: [FormsModule],
})
export class Form {
  private tasksService = inject(TasksService);
  value = '';

  onSubmit() {
    this.tasksService.add({ text: this.value });
    this.value = '';
  }
}
