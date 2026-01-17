import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { filter, map, switchMap } from 'rxjs';
import { TodosService } from '../../data/todos.service';

@Component({
  selector: 'app-todo-details',
  imports: [CommonModule],
  templateUrl: './todo-details.component.html',
  styleUrl: './todo-details.component.css',
})
export class TodoDetailsComponent {
  private route = inject(ActivatedRoute);
  private todosService = inject(TodosService);

  todo$ = this.route.paramMap.pipe(
    map((p) => Number(p.get('id'))),
    filter((id) => Number.isFinite(id) && id > 0),
    switchMap((id) => this.todosService.getTodoById(id))
  );
}
