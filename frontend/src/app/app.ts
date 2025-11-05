import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { TodoService, Todo } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'Todo アプリ';
  todos: Todo[] = [];
  newTodoTitle = '';
  editingTodo: Todo | null = null;
  editTitle = '';
  errorMessage = '';

  constructor(private todoService: TodoService) { }

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error loading todos:', error);
        this.errorMessage = 'Todo の読み込みに失敗しました';
      }
    });
  }

  addTodo(): void {
    if (!this.newTodoTitle.trim()) {
      return;
    }

    this.todoService.createTodo(this.newTodoTitle).subscribe({
      next: (todo) => {
        this.todos.push(todo);
        this.newTodoTitle = '';
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error creating todo:', error);
        this.errorMessage = 'Todo の作成に失敗しました';
      }
    });
  }

  toggleComplete(todo: Todo): void {
    this.todoService.updateTodo(todo.id, { completed: !todo.completed }).subscribe({
      next: (updatedTodo) => {
        const index = this.todos.findIndex(t => t.id === todo.id);
        if (index !== -1) {
          this.todos[index] = updatedTodo;
        }
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error updating todo:', error);
        this.errorMessage = 'Todo の更新に失敗しました';
      }
    });
  }

  startEdit(todo: Todo): void {
    this.editingTodo = todo;
    this.editTitle = todo.title;
  }

  cancelEdit(): void {
    this.editingTodo = null;
    this.editTitle = '';
  }

  saveEdit(): void {
    if (!this.editingTodo || !this.editTitle.trim()) {
      return;
    }

    this.todoService.updateTodo(this.editingTodo.id, { title: this.editTitle }).subscribe({
      next: (updatedTodo) => {
        const index = this.todos.findIndex(t => t.id === this.editingTodo!.id);
        if (index !== -1) {
          this.todos[index] = updatedTodo;
        }
        this.editingTodo = null;
        this.editTitle = '';
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error updating todo:', error);
        this.errorMessage = 'Todo の更新に失敗しました';
      }
    });
  }

  deleteTodo(id: number): void {
    if (!confirm('このTodoを削除しますか?')) {
      return;
    }

    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== id);
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error deleting todo:', error);
        this.errorMessage = 'Todo の削除に失敗しました';
      }
    });
  }

  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  get incompleteCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }
}
