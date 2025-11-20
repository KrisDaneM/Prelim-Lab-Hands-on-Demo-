import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding-demo.html',
  styleUrls: ['./data-binding-demo.css'],
})
export class DataBindingDemoComponent {
  title = "My First App!";
  description = "This is my new Angular Application";

  imageUrl: string = '../assets/logo-angular.png';
  w: number = 50;
  h: number = 50;
  altText: string = 'Angular Logo';

  textColor: string = 'blue';
  isHighlighted: boolean = true;

  yourName: string = "";

  count: number = 0;

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }
}
