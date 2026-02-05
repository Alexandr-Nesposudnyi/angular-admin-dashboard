import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Task } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly baseUrl = 'http://localhost:3001/tasks';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Task[]> {
    return this.http.get<Task[]>(this.baseUrl);
  }
  create(payload: Omit<Task, 'id'>): Observable<Task> {
  return this.http.post<Task>(this.baseUrl, payload);
}
delete(id: number) {
  return this.http.delete<void>(`${this.baseUrl}/${id}`);
}
update(id: number, changes: Partial<Omit<Task, 'id'>> ) {
  return this.http.patch<Task>(`${this.baseUrl}/${id}`, changes);
}
}