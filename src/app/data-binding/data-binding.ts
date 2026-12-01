import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  // 1. Interpolation
  pageTitle = 'Data Binding';
  skills = ['Lua and Blender', 'JavaScript', 'TypeScript', 'Angular', 'Unity', 'Dart'];

  // 2 and 3. Property binding and event binding
  skillName = 'Blenderist';
  skillLevel = 40;

  increase() {
    this.skillLevel = Math.min(this.skillLevel + 10, 100);
  }

  decrease() {
    this.skillLevel = Math.max(this.skillLevel - 10, 0);
  }

  // 4. Two-way binding
  visitorName = '';
  visitorMessage = '';
}
