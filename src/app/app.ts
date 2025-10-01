import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './task.service';
import { Task } from './task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  tasks: Task[] = [];
  newTask: Task = { title: '', description: '', completed: false };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(data => this.tasks = data);
  }

  addTask(): void {
    if (!this.newTask.title) return;
    this.taskService.addTask(this.newTask).subscribe(() => {
      this.newTask = { title: '', description: '', completed: false };
      this.loadTasks();
    });
  }

  updateTask(task: Task): void {
    this.taskService.updateTask(task).subscribe();
  }

  deleteTask(id?: number): void {
    if (!id) return;
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
  }
}