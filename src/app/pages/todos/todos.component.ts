import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { Todo, TodosService } from '../../data/todos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todos',
  imports: [CommonModule],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css',
})
export class TodosComponent {
  todos$!: Observable<Todo[]>;

  constructor(private todosService: TodosService, private router: Router) {}

  ngOnInit(): void {
    this.todos$ = this.todosService.getTodos().pipe(map((t) => t.slice(0, 10)));
  }

  openTodo(id: number): void {
    this.router.navigate(['/todos', id]);
  }

  trackById(_: number, todo: Todo): number {
    return todo.id;
  }
}
