import { inject, Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/tasks';

  get(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  add(body: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, body);
  }

  update(id: number, body: Partial<Task>): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/${id}`, body);
  }

  delete(id: number): Observable<Task> {
    return this.http.delete<Task>(`${this.apiUrl}/${id}`);
  }
}
