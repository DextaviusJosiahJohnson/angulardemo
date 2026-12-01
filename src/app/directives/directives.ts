import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'ADF Website', tech: 'Vue' },
    { name: 'Dine-O-Rama', tech: 'Vue' },
    { name: 'Surtr Session Saver', tech: 'Python' }
  ];

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
    { tool: 'Blender', level: 'Beginner'},
    { tool: 'Unity Engine', level: 'Beginner'},
    { tool: 'Dart', level: 'Beginner'},
    { tool: 'Kotlin', level: 'Beginner'},
    { tool: 'C#', level: 'Beginner'},
    { tool: 'Lua', level: 'Beginner'},
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}
