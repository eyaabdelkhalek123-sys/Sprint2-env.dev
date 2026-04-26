import { Component, OnInit, signal } from '@angular/core';
import { Route, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('MyCinema');

  constructor (public authService: Auth , 
    private router : Router
  ) {} 


  /*ngOnInit () { 
  let isloggedin: string; 
  let loggedUser:string; 
  
  isloggedin = localStorage.getItem('isloggedIn') !; 
  loggedUser = localStorage.getItem('loggedUser') !; 
  if (isloggedin!="true" || !loggedUser) 
      this.router.navigate(['/login']); 
  else 
   this.authService.setLoggedUserFromLocalStorage(loggedUser); 
} */

/*ngOnInit() {
  const isloggedin = localStorage.getItem('isloggedIn');
  const loggedUser = localStorage.getItem('loggedUser');

  // Routes publiques : ne pas rediriger
  const publicRoutes = ['/login', '/register', '/app-forbidden'];
  const currentUrl = this.router.url;
  const isPublic = publicRoutes.some(r => currentUrl.startsWith(r));

  if (isloggedin === 'true' && loggedUser) {
    this.authService.setLoggedUserFromLocalStorage(loggedUser);
  } else if (!isPublic) {
    this.router.navigate(['/login']); // redirige seulement si route privée
  }
}*/

ngOnInit() {
  // Laisser le guard gérer les redirections
  // On restaure juste la session si le token existe
  const jwt = localStorage.getItem('jwt');
  if (jwt && jwt !== 'null') {
    this.authService.loadToken();
  }
}

  onLogout()
  { 
    this.authService.logout(); 
  }

}
