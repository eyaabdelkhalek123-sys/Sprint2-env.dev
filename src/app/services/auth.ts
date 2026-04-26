import { Injectable } from '@angular/core';
import { User } from '../model/user.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  /*users: User[] = [{ "username": "admin", "password": "123", "roles": ['ADMIN'] },
  { "username": "eya", "password": "123", "roles": ['USER'] }];*/

  public loggedUser!: string;
  public isloggedIn: Boolean = false;
  public roles!: string[];

  apiURL: string = 'http://localhost:8083/users'; 
  token!:string; 
  private helper = new JwtHelperService();

  public regitredUser : User = new User(); 

  constructor(private router: Router,
              private http : HttpClient) {
        this.loadToken();
               }

  login(user : User) { 
    return this.http.post<User>(this.apiURL+'/login', user , {observe:'response'}); 
  } 

  saveToken(jwt: string) {
    localStorage.setItem('jwt', jwt);
    this.token = jwt;
    this.isloggedIn = true;
    this.decodeJWT();
  }

  decodeJWT() {
    if (this.token == undefined) return;
    const decodedToken = this.helper.decodeToken(this.token);
    this.roles = decodedToken.roles;
    this.loggedUser = decodedToken.sub;
  }

  /*loadToken() {
    this.token = localStorage.getItem('jwt')!;
    this.decodeJWT();
  }*/

    loadToken() {
    const jwt = localStorage.getItem('jwt');
      if (jwt && jwt !== 'null') {
        this.token = jwt;
        this.isloggedIn = true;
        this.decodeJWT();
      } 
      else {
        this.token = undefined!;
        this.isloggedIn = false;
      }
}
  
  getToken():string { 
    return this.token; 
  } 

  /*logout() {
    this.isloggedIn = false;
    this.loggedUser = undefined!;
    this.roles = undefined!;
    localStorage.removeItem('loggedUser');
    localStorage.setItem('isloggedIn', String(this.isloggedIn));
    this.router.navigate(['/login']);
  }*/

    logout() {
      this.isloggedIn = false;
      this.loggedUser = undefined!;
      this.roles = undefined!;
      localStorage.removeItem('loggedUser');
      localStorage.removeItem('isloggedIn');
      localStorage.removeItem('jwt');        // ← AJOUTER cette ligne
      this.router.navigate(['/login']);
    }

  /*SignIn(user: User): Boolean {  //verifie le user
    let validUser: Boolean = false;
    this.users.forEach((curUser) => {
      if (user.username == curUser.username && user.password == curUser.password) {
        validUser = true;
        this.loggedUser = curUser.username;
        this.isloggedIn = true;
        this.roles = curUser.roles;
        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isloggedIn', String(this.isloggedIn));
      }
    });

    return validUser;
  }*/

  isAdmin(): Boolean {
    if (!this.roles) //this.roles== undefiened 
      return false;
    return (this.roles.indexOf('ADMIN') > -1);
  }

  /*setLoggedUserFromLocalStorage(login: string) {
    this.loggedUser = login;
    this.isloggedIn = true;
    this.getUserRoles(login);
  }*/

  /*getUserRoles(username: string) {
    this.users.forEach((curUser) => {
      if (curUser.username == username) {
        this.roles = curUser.roles;
      }
    });
  }*/

    registerUser(user :User){ 
      return this.http.post<User>(this.apiURL+'/register', user, 
      {observe:'response'}); 
    } 

    setRegistredUser(user : User){ 
  this.regitredUser=user; 
} 
 
  getRegistredUser(){ 
    return this.regitredUser; 
  } 

  validateEmail(code : string){ 
return this.http.get<User>(this.apiURL+'/verifyEmail/'+code); 
} 

}
