import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  clickCount = signal<number>(0);
  // interval = signal<number>(0);
  private clickCountObservable = toObservable(this.clickCount);

  private interval = interval(1000);
  private intervalSignal = toSignal(this.interval, { initialValue: 0 });
  doubleInterval = computed(() => this.intervalSignal() * 2);

  customObservable$ = new Observable((subscriber) => {
    let count = 1;
    const interval = setInterval(() => {
      if (count > 3) {
        clearInterval(interval);
        subscriber.complete();
        subscriber.error();
        return;
      }
      console.log('EMITTING NEW VALUE');
      subscriber.next({ message: 'NEW VALUE' });
      count++;
    }, 2000);
  });

  constructor() {
    // effect(() => {
    //   // console.log(`Button clicked ${this.clickCount()} times`);
    //   console.log(`Count ${this.doubleInterval()}`);
    // });
  }

  ngOnInit() {
    // setInterval(() => {
    //   this.interval.update((prevCount) => prevCount + 1);
    // }, 1000);
    // const subscription = interval(1000)
    //   .pipe(map((val) => val * 5))
    //   .subscribe({
    //     next: (val) => console.log(val),
    //   });
    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // });

    const subscription = this.clickCountObservable.subscribe({
      next: (val) => console.log(`Button clicked ${val} times`),
    });

    this.customObservable$.subscribe({
      next: (val) => console.log(val),
      complete: () => console.log('ITERATION COMPLETED'),
      error: () => console.log('ERROR'),
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
