import { Component, model, signal } from '@angular/core';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-counter-manager',
  imports: [Counter],
  templateUrl: './counter-manager.html',
  styleUrl: './counter-manager.css',
})
export class CounterManager {
  firstCounter = signal<number>(0);
  secondCounter = signal<number>(0);

  handleFirstCounterChanged(value: number) {
    console.log('[Event][Subscribe] First counter Changed ' + value);
  }

  handleSecondCounterChanged(value: number) {
    console.log('[Event][Subscribe] Second counter Changed ' + value);
  }

  handleIncrementAll() {
    this.firstCounter.update((previous) => previous + 1);
    this.secondCounter.update((previous) => previous + 1);
  }

  handleDecrementAll() {
    if (this.firstCounter() > 0) {
      this.firstCounter.update((previous) => previous - 1);
    }

    if (this.secondCounter() > 0) {
      this.secondCounter.update((previous) => previous - 1);
    }
  }
}
