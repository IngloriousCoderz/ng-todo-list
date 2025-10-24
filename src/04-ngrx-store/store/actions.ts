import { createAction, props } from '@ngrx/store';

export const addTask = createAction('[Tasks] Add Task', props<{ text: string }>());

export const toggleTask = createAction('[Tasks] Toggle Task', props<{ id: number }>());

export const deleteTask = createAction('[Tasks] Delete Task', props<{ id: number }>());
