import {
  Component,
  computed,
  effect,
  input,
  model,
  OnInit,
} from '@angular/core';
import { MinusIconComponent } from '../icons/minus-icon-component/minus-icon-component';
import { PlusIconComponent } from '../icons/plus-icon-component/plus-icon-component';
import { XIconComponent } from '../icons/x-icon-component/x-icon-component';

@Component({
  selector: 'app-counter',
  imports: [PlusIconComponent, MinusIconComponent, XIconComponent],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter implements OnInit {
  nameCounter = input.required<string>();
  counter = model.required<number>();

  constructor() {
    effect(() => {
      console.log(this.nameCounter() + ' - ' + this.counter());
    });
  }

  doubleCounter = computed(() => this.counter() * 2);

  handleIncrement() {
    this.counter.update((previous) => previous + 1);
  }

  handleDecrement() {
    if (this.counter() > 0) {
      this.counter.update((previous) => previous - 1);
    }
  }

  ngOnInit(): void {}
}
