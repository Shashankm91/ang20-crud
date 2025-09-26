import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { Databinding } from './components/databinding/databinding';
import { Controlflow } from './components/controlflow/controlflow';
import { StudentList } from './components/crud-app/student-list/student-list';
import { Studentform } from './components/crud-app/studentform/studentform';
import { Editform } from './components/editform/editform';

export const routes: Routes = [
    {path:'admin',component:Admin},
    {path:'data-binding',component:Databinding},
    {path:'control-flow',component:Controlflow},
    {path:'students',component:StudentList},
    {path:'student/new',component:Studentform},
    {path:'student/edit/:id',component:Editform}
    
];
