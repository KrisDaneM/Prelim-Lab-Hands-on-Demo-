import { Component, signal } from '@angular/core';
import { DataBindingDemoComponent } from './data-binding-demo/data-binding-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DataBindingDemoComponent], // removed RouterOutlet
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('my-first-app');
}
