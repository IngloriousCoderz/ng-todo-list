import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../store/selectors';
import { deleteTask, loadTasks, toggleTask } from '../store/actions';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  private store = inject(Store);
  tasks = this.store.selectSignal(selectAllTasks);

  ngOnInit() {
    this.store.dispatch(loadTasks());
  }

  onToggleClick(id: number) {
    this.store.dispatch(toggleTask({ id }));
  }

  onDeleteClick(id: number) {
    this.store.dispatch(deleteTask({ id }));
  }
}
