import {Component, OnInit} from '@angular/core';
import {ICreate} from '../../model/Todo';
import {FormsModule} from '@angular/forms';
import {ApiTodoService} from '../../services/api-todo-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-create',
  imports: [
    FormsModule
  ],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create {

  public todo:ICreate={
    title:'',
    description:'',
    priority: 0,
    createdAt: new Date(),
  };

  constructor(
    private apiService:ApiTodoService,
    private router:Router,
  ) {}

  enviar(){
    this.apiService.postTodo(this.todo).subscribe({
      next: ()=>{
        this.router.navigate(['']);
      }
    })
  }



}
