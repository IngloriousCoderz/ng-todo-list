import { createReducer, on } from '@ngrx/store';
import { Task } from '../models/task.model';
import { addTask, toggleTask, deleteTask } from './tasks.actions';

export interface TasksState {
  tasks: Task[];
}

export const initialState: TasksState = {
  tasks: [
    { id: 1, text: 'Learn Angular', completed: true },
    { id: 2, text: 'Pass job interview', completed: false },
    { id: 3, text: 'Forget everything' },
  ],
};

export const tasksReducer = createReducer(
  initialState,

  on(addTask, (state, { text }) => {
    const maxId = state.tasks.length ? state.tasks[state.tasks.length - 1].id : 0;
    const newTask = { id: maxId + 1, text };
    return {
      ...state,
      tasks: [...state.tasks, newTask],
    };
  }),

  on(toggleTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ),
  })),

  on(deleteTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter((task) => task.id !== id),
  }))
);
