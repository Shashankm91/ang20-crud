import { Component, inject, OnInit } from '@angular/core';
import { Student } from '../../../model/student';
import { FormsModule } from '@angular/forms';
import { Studentservice } from '../../../service/studentservice';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-studentform',
  imports: [FormsModule],
  templateUrl: './studentform.html',
  styleUrl: './studentform.css'
})
export class Studentform implements OnInit{
   newStudent:Student={
    id:0,
    firstname:'',
    lastname:'',
    age:0
   }
   formvalue:any;
   private studentSrv=inject(Studentservice);
   private router=inject(Router);
   private route=inject(ActivatedRoute);
   id:any;
   ngOnInit(): void {
     this.id=this.route.snapshot.paramMap.get('id');
   }
   store(){
    if(this.id){
     this.formvalue = { ...this.newStudent, id: this.id };
    // this.studentSrv.updateStudent(this.formValue);
    //  debugger;
     this.router.navigate(['/student-list']);
    }else{
       this.formvalue=this.newStudent;
    this.studentSrv.create(this.formvalue);
    this.router.navigate(['/students']);
    }
   }
   
}
