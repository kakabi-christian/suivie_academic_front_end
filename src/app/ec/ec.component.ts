import { ActivatedRoute, Router } from '@angular/router';
import { routes } from './../app.routes';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ec',
  imports: [],
  templateUrl: './ec.component.html',
  styleUrl: './ec.component.css'
})
export class EcComponent {
 donnee?:string;
 constructor(private route: ActivatedRoute,private router:Router) {
   this.donnee= this.route.snapshot.params['data'];
      if(this.donnee && Number.parseInt(this.donnee,10)>50)
    {
      this.router.navigate(['salle']);
    }
    else
    {
      this.router.navigate(['ec',this.donnee]);
    }
  }

}
