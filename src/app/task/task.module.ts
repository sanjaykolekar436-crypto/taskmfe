import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskComponent } from './task.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [TaskComponent],
  imports: [
    CommonModule,
     RouterModule.forChild([
      { path: '', component: TaskComponent }
    ])
  ]
})
export class TaskModule { }
