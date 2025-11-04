import {Component, OnInit} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ICreate, IData, ITodo} from '../../model/Todo';
import {ActivatedRoute, Router} from '@angular/router';
import {ApiTodoService} from '../../services/api-todo-service';

@Component({
  selector: 'app-update',
    imports: [
        FormsModule,
        ReactiveFormsModule
    ],
  templateUrl: './update.html',
  styleUrl: './update.css',
})
export class Update implements OnInit {
  id: number=0;
  public data:IData={
    id:0,
    title:'',
    description:'',
    priority: 0,
    isCompleted: false,
    createdAt: new Date(),
    updatedAt:new Date(),
    dueAt:null
  };
  constructor(
    private router:ActivatedRoute,
    private apiService:ApiTodoService,
    private route:Router
  ) {}

  ngOnInit(): void {
    this.router.params.subscribe(params => {
      this.id = params['id'];
    })
    this.apiService.getTodoFindById(this.id).subscribe(data => {
      this.data=data.data;
    })
  }
  enviar(){
    this.apiService.putTodo(this.id,this.data).subscribe(data=>{
      this.route.navigate(['']);
    })
  }
}
