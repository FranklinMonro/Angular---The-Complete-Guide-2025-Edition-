import { Component } from '@angular/core';
import { LifecycleComponent } from './lifecycle/lifecycle';

@Component({
  selector: 'lif-app',
  imports: [LifecycleComponent],
  templateUrl: './lif-app.html',
  styleUrl: './lif-app.css',
})
export class LifAppComponent {
  lifecycleComponentIsVisible = false;

  lifecycleInputText = `Some Random Number: ${Math.random() * 100}`;

  onToggleLifecycleComponentVisibility() {
    this.lifecycleComponentIsVisible = !this.lifecycleComponentIsVisible;
  }

  onChangeLifecycleInputText() {
    this.lifecycleInputText = `Some Random Number: ${Math.random() * 100}`;
  }
}
