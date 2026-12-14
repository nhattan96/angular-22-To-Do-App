import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { firstValueFrom } from 'rxjs';
import { Loading } from '../loading/loading';
import { Todo as TodoItem, TodoService } from '../todo.service';

@Component({
  selector: 'app-todo',
  imports: [
    FormsModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    Loading,
  ],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  private readonly todoService = inject(TodoService);

  protected readonly title = signal('My To-Do List');
  protected readonly newTodo = signal('');
  protected readonly todos = signal<TodoItem[]>([]);
  protected readonly error = signal('');
  protected readonly remainingCount = computed(
    () => this.todos().filter((todo) => !todo.completed).length,
  );

  constructor() {
    this.loadTodos();
  }

  private async loadTodos(): Promise<void> {
    try {
      this.todos.set(await firstValueFrom(this.todoService.getTodos()));
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Failed to load todos');
    }
  }

  protected addTodo(): void {
    const title = this.newTodo().trim();
    if (!title) return;

    this.todos.update((todos) => [
      ...todos,
      { id: Date.now(), title, completed: false },
    ]);
    this.newTodo.set('');
  }

  protected toggleTodo(id: number): void {
    this.todos.update((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  protected deleteTodo(id: number): void {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  protected clearCompleted(): void {
    this.todos.update((todos) => todos.filter((todo) => !todo.completed));
  }
}
