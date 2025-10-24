import { inject, Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasksSignal = signal<Task[]>([]);
  private loadingSignal = signal(false);

  tasks = this.tasksSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/tasks';

  get() {
    this.loadingSignal.set(true);
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: (tasks) => {
        this.tasksSignal.set(tasks);
        this.loadingSignal.set(false);
      },
      error: (err) => {
        this.loadingSignal.set(false);
        // handle error
      },
    });
  }

  add(body: Partial<Task>) {
    this.http.post<Task>(this.apiUrl, body).subscribe((task) => {
      this.tasksSignal.update((tasks) => [...tasks, task]);
    });
  }

  update(id: number, body: Partial<Task>) {
    this.http
      .patch<Task>(`${this.apiUrl}/${id}`, body)
      .subscribe((task) =>
        this.tasksSignal.update((tasks) =>
          tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
        )
      );
  }

  delete(id: number) {
    this.http
      .delete<Task>(`${this.apiUrl}/${id}`)
      .subscribe((task) =>
        this.tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id))
      );
  }
}
