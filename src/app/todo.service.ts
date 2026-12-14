import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
}

interface DummyTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface TodoResponse {
  todos: DummyTodo[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dummyjson.com/todos?delay=3000';

  getTodos(): Observable<Todo[]> {
    return this.http.get<TodoResponse>(this.apiUrl).pipe(
      map((data) =>
        data.todos.map(({ id, todo, completed, userId }) => ({
          id,
          title: todo,
          completed,
          userId,
        })),
      ),
    );
  }
}
