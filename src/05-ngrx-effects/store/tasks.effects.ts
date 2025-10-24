import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, concatMap, take } from 'rxjs/operators';
import { TasksService } from '../services/tasks.service';
import * as TasksActions from './tasks.actions';
import { selectAllTasks } from './tasks.selectors';
import { Store } from '@ngrx/store';

@Injectable()
export class TasksEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private tasksService = inject(TasksService);

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.loadTasks),
      switchMap(() =>
        this.tasksService.get().pipe(
          map((tasks) => TasksActions.loadTasksSuccess({ tasks })),
          catchError((error) => of(TasksActions.loadTasksFailure({ error: error.message })))
        )
      )
    )
  );

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.addTask),
      concatMap(({ text }) =>
        this.tasksService.add({ text }).pipe(
          map((task) => TasksActions.addTaskSuccess({ task })),
          catchError((error) => of(TasksActions.addTaskFailure({ error: error.message })))
        )
      )
    )
  );

  toggleTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.toggleTask),
      concatMap(({ id }) =>
        this.store.select(selectAllTasks).pipe(
          take(1),
          switchMap((tasks) => {
            const task = tasks.find((t) => t.id === id);
            const completed = !(task?.completed ?? false);

            return this.tasksService.update(id, { completed }).pipe(
              map((task) => TasksActions.toggleTaskSuccess({ task })),
              catchError((error) => of(TasksActions.toggleTaskFailure({ error: error.message })))
            );
          })
        )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TasksActions.deleteTask),
      concatMap(({ id }) =>
        this.tasksService.delete(id).pipe(
          map(() => TasksActions.deleteTaskSuccess({ id })),
          catchError((error) => of(TasksActions.deleteTaskFailure({ error: error.message })))
        )
      )
    )
  );
}
