import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { interval, map, take } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  clickCount = signal<number>(0);
  interval = signal<number>(0);

  clickCountObservable$ = toObservable(this.clickCount);

  constructor() {}

  ngOnInit() {
    const subscription = interval(1000)
      .pipe(
        map((val) => val * 2),
        take(5)
      )
      .subscribe({
        next: (val) => {
          this.interval.set(val);
          console.log(val);
        },
        complete: () => console.log('INTERVAL COMPLETED'),
      });

    this.clickCountObservable$.subscribe({
      next: (val) => console.log(`BUTTON CLICKED ${val} times`),
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
