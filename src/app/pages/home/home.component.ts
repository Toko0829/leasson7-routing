import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  weekendDenied = false;
  private sub?: Subscription;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.sub = this.route.queryParamMap.subscribe((qp) => {
      this.weekendDenied = qp.get('weekendDenied') === 'true';
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  goTodos(): void {
    this.router.navigate(['/todos']);
  }

 
  goWeekend(): void {
    this.router.navigate(['/weekend-party'], { queryParams: { bypass: true } });
  }
}
