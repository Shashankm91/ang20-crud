import { Injectable } from '@angular/core';
import { Student } from '../model/student';

@Injectable({
  providedIn: 'root'
})
export class Studentservice {
  private students:Student[]=[
    {id:1,firstname:'Shashank',lastname:'Morekar',age:20},
    {id:2,firstname:'Mohit',lastname:'Raina',age:30},
    {id:3,firstname:'Ajay',lastname:'Ratra',age:25},
    {id:4,firstname:'Ajit',lastname:'Agarkar',age:22},

  ];

  getStudents(){
    return this.students;
  }
  create(student:Student){
    student.id = this.nextId();
    this.students.push(student);
  }
 private nextId(): number {
    return this.students.length +1;
  }
   deleteStudent(id: number|undefined) {
    this.students = this.students.filter(s => s.id !== id);
  }
  getById(id: number) {
    return this.students.find(s => s.id === id);
  }
  updateStudent(s: Student) {

    const student = this.students.find(x => x.id === Number(s.id));
    console.log('Found student:', student);

    if (student){
     console.log("inside if...");

     Object.assign(student, {
      firstname: s.firstname || student.firstname,
      lastname: s.lastname || student.lastname,
      age: s.age != null ? s.age : student.age,
    });// updates the existing object
    }
  }
}
