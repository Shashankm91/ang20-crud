import { Component } from '@angular/core';
import { Users } from '../users/users';

@Component({
  selector: 'app-admin',
  imports: [Users],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

}
