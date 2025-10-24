import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tasks } from '../services/tasks';

@Component({
  selector: 'app-form',
  templateUrl: './form.html',
  imports: [FormsModule],
})
export class Form {
  tasks = inject(Tasks);
  value = '';

  onSubmit() {
    this.tasks.add(this.value);
    this.value = '';
  }
}
