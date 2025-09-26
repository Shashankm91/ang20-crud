import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../model/student';
import { Studentservice } from '../../service/studentservice';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editform',
  imports: [FormsModule],
  templateUrl: './editform.html',
  styleUrl: './editform.css'
})
export class Editform implements OnInit{
newStudent:Student={
    id:0,
    firstname:'',
    lastname:'',
    age:0
   }
   private studentSrv=inject(Studentservice);
   private route=inject(ActivatedRoute);
   private router=inject(Router);
   id:any;
   studentData:any;
   formvalue:any;
   ngOnInit(): void {
     this.id=this.route.snapshot.paramMap.get('id');
    //  console.log(this.id);
     this.studentData=this.studentSrv.getById(Number(this.id));
     this.newStudent={...this.studentData};
     
     
   }

   update(){
    this.formvalue=this.newStudent;
    this.studentSrv.updateStudent(this.formvalue);
    this.router.navigate(['/students']);
   }
}
