import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TaskService, Task } from './services/task.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  title = 'Task Management System';
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  selectedStatus: string = 'ALL';
  selectedPriority: string = 'ALL';
  searchTerm: string = '';

  // Statistics
  totalTasks: number = 0;
  completedTasks: number = 0;
  todoTasks: number = 0;
  inProgressTasks: number = 0;
  completionRate: number = 0;

  // Editing
  editingTask: Task | null = null;
  showEditModal: boolean = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.calculateStatistics();
        this.applyFilters();
      },
      error: (err) => {
        console.error('Failed to load tasks:', err);
      }
    });
  }

  calculateStatistics(): void {
    this.totalTasks = this.tasks.length;
    this.completedTasks = this.tasks.filter(task => task.status === 'COMPLETED').length;
    this.todoTasks = this.tasks.filter(task => task.status === 'TODO').length;
    this.inProgressTasks = this.tasks.filter(task => task.status === 'IN_PROGRESS').length;
    this.completionRate = this.totalTasks > 0 ? Math.round((this.completedTasks / this.totalTasks) * 100) : 0;
  }

  applyFilters(): void {
    this.filteredTasks = this.tasks.filter(task => {
      const statusMatch = this.selectedStatus === 'ALL' || task.status === this.selectedStatus;
      const priorityMatch = this.selectedPriority === 'ALL' || task.priority === this.selectedPriority;
      const searchMatch = this.searchTerm === '' || 
        task.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      return statusMatch && priorityMatch && searchMatch;
    });
  }

  onStatusFilterChange(status: string): void {
    this.selectedStatus = status;
    this.applyFilters();
  }

  onPriorityFilterChange(priority: string): void {
    this.selectedPriority = priority;
    this.applyFilters();
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  addTask(title: string, description: string, priority: string = 'MEDIUM', dueDate?: string): void {
    if (!title.trim()) return;

    const newTask: Task = {
      title: title.trim(),
      description: description.trim(),
      status: 'TODO',
      priority: priority as 'LOW' | 'MEDIUM' | 'HIGH',
      dueDate: dueDate || undefined
    };

    this.taskService.createTask(newTask).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        console.error('Failed to create task:', err);
      }
    });
  }

  toggleTask(task: Task): void {
    task.status = task.status === 'COMPLETED' ? 'TODO' : 'COMPLETED';
    this.taskService.updateTask(task).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        console.error('Failed to update task:', err);
      }
    });
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (err) => {
          console.error('Failed to delete task:', err);
        }
      });
    }
  }

  editTask(task: Task): void {
    this.editingTask = { ...task };
    this.showEditModal = true;
  }

  saveEditTask(): void {
    if (this.editingTask && this.editingTask.id) {
      this.taskService.updateTask(this.editingTask).subscribe({
        next: () => {
          this.loadTasks();
          this.closeEditModal();
        },
        error: (err) => {
          console.error('Failed to update task:', err);
        }
      });
    }
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.editingTask = null;
  }
}
