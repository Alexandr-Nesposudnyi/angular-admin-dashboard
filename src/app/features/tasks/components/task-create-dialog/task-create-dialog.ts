import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { Task, TaskPriority, TaskStatus } from '../../models/task';

export type CreateTaskPayload = {
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
};

export type TaskDialogData = {
  mode: 'create' | 'edit';
  initial?: Pick<Task, 'title' | 'status' | 'priority'>;
};

@Component({
  selector: 'app-task-create-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './task-create-dialog.html',
  styleUrl: './task-create-dialog.scss',
})
export class TaskCreateDialogComponent {
  form: FormGroup;

  readonly statuses: TaskStatus[] = ['todo', 'in_progress', 'done'];
  readonly priorities: TaskPriority[] = ['low', 'medium', 'high'];

  readonly mode: 'create' | 'edit';

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<TaskCreateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public readonly data: TaskDialogData
  ) {
    this.mode = data?.mode ?? 'create';

    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      status: ['todo' as TaskStatus, [Validators.required]],
      priority: ['medium' as TaskPriority, [Validators.required]],
    });

    if (this.mode === 'edit' && data?.initial) {
      this.form.patchValue({
        title: data.initial.title,
        status: data.initial.status,
        priority: data.initial.priority,
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue() as CreateTaskPayload;
    this.dialogRef.close(value);
  }
}
