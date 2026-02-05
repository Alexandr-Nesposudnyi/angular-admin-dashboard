import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject, switchMap } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

import {
  TaskCreateDialogComponent,
  CreateTaskPayload,
  TaskDialogData,
} from '../../components/task-create-dialog/task-create-dialog';

import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { NotificationsService } from '../../../../shared/services/notifications';

import { Task } from '../../models/task';
import { TasksService } from '../../services/tasks';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatChipsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
  ],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.scss',
})
export class TasksListComponent {
  displayedColumns: string[] = ['title', 'status', 'priority', 'actions'];

  private readonly reload$ = new BehaviorSubject<void>(undefined);
  tasks$ = this.reload$.pipe(switchMap(() => this.tasksService.getAll()));

  constructor(
    private readonly tasksService: TasksService,
    private readonly dialog: MatDialog,
    private readonly notifications: NotificationsService
  ) {}

  openCreateDialog(): void {
    const ref = this.dialog.open(TaskCreateDialogComponent, {
      width: '520px',
      data: { mode: 'create' } as TaskDialogData,
    });

    ref.afterClosed().subscribe((payload: CreateTaskPayload | undefined) => {
      if (!payload) return;

      const newTask: Omit<Task, 'id'> = {
        title: payload.title,
        status: payload.status,
        priority: payload.priority,
        createdAt: new Date().toISOString(),
      };

      this.tasksService.create(newTask).subscribe({
        next: () => {
          this.notifications.success('Task created');
          this.reload$.next();
        },
        error: () => {
          this.notifications.error('Failed to create task');
        },
      });
    });
  }

  openEditDialog(task: Task): void {
    const data: TaskDialogData = {
      mode: 'edit',
      initial: {
        title: task.title,
        status: task.status,
        priority: task.priority,
      },
    };

    const ref = this.dialog.open(TaskCreateDialogComponent, {
      width: '520px',
      data,
    });

    ref.afterClosed().subscribe((payload: CreateTaskPayload | undefined) => {
      if (!payload) return;

      this.tasksService
        .update(task.id, {
          title: payload.title,
          status: payload.status,
          priority: payload.priority,
        })
        .subscribe({
          next: () => {
            this.notifications.success('Task updated');
            this.reload$.next();
          },
          error: () => {
            this.notifications.error('Failed to update task');
          },
        });
    });
  }

  deleteTask(id: number): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '420px',
      data: {
        title: 'Delete task',
        message: 'Are you sure you want to delete this task?',
        confirmText: 'Delete',
        cancelText: 'Cancel',
      },
    });

    ref.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;

      this.tasksService.delete(id).subscribe({
        next: () => {
          this.notifications.success('Task deleted');
          this.reload$.next();
        },
        error: () => {
          this.notifications.error('Failed to delete task');
        },
      });
    });
  }
}