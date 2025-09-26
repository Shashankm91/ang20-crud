import { Component, inject, OnInit } from '@angular/core';
import { Student } from '../../../model/student';
import { Studentservice } from '../../../service/studentservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-list',
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit{

  students:Student[]=[];

  private studentSrv=inject(Studentservice);
  private router=inject(Router);
  ngOnInit(): void {
    this.getAllStudents();
  }
  getAllStudents(){
    this.students=this.studentSrv.getStudents();
  }
  add(){
    this.router.navigate(['/student/new']);
  }
  edit(id:number){
    this.router.navigate(['/student/edit',id]);
  }
  delete(id:number|undefined){
    this.studentSrv.deleteStudent(id);
    alert('Student Deleted');
    this.getAllStudents();
  }

}
