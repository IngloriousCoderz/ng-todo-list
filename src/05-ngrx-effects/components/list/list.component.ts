import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../../store/tasks.selectors';
import { deleteTask, loadTasks, toggleTask } from '../../store/tasks.actions';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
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
