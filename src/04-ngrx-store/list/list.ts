import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../store/selectors';
import { deleteTask, toggleTask } from '../store/actions';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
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
