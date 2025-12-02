import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { interval, map, take } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  clickCount: number = 0;
  interval: number = 0;

  constructor() {}

  ngOnInit() {
    const intervalValue = setInterval(() => {
      this.interval += 1;
      if (this.interval === 4) {
        clearInterval(intervalValue);
      }
    }, 1000);

    const subscription = interval(1000)
      .pipe(
        map((val) => val * 5),
        take(5)
      )
      .subscribe({
        next: (val) => console.log(val),
      });
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onClick() {
    this.clickCount += 1;
    console.log(`BUTTON CLICKED ${this.clickCount} times`);
  }
}
