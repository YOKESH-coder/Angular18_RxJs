import { Component, computed, effect, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  clickCount = signal<number>(0);
  interval = signal<number>(0);
  doubleInterval = computed(() => {
    return this.interval() * 2;
  });

  constructor() {
    effect(() => {
      console.log(`CLICK COUNT ${this.clickCount()}`);
    });
  }

  ngOnInit() {
    const intervalValue = setInterval(() => {
      this.interval.update((prevInterval) => prevInterval + 1);
      console.log(`COUNT ${this.interval()}`);
      if (this.interval() === 4) {
        clearInterval(intervalValue);
      }
    }, 1000);
  }

  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
