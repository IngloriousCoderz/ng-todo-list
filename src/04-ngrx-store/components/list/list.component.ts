import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../../store/tasks.selectors';
import { deleteTask, toggleTask } from '../../store/tasks.actions';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class List {
  private store = inject(Store);
  tasks = this.store.selectSignal(selectAllTasks);

  onToggleClick(id: number) {
    this.store.dispatch(toggleTask({ id }));
  }

  onDeleteClick(id: number) {
    this.store.dispatch(deleteTask({ id }));
  }
}
