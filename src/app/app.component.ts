import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone:true,
  imports:[RouterOutlet],
  templateUrl:'./app.component.html',
  styles:[`
    .header-cinema{
      background:black;
      color:white;
      padding:40px;
      text-align:center;
    }
  `]
})
export class AppComponent {

}