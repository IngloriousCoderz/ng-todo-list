import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { addTask } from '../../store/tasks.actions';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  imports: [FormsModule],
})
export class Form {
  private store = inject(Store);
  value = '';

  onSubmit() {
    this.store.dispatch(addTask({ text: this.value }));
    this.value = '';
  }
}
