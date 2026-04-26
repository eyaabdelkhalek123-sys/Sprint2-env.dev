import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { Auth } from '../services/auth';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit {

  public user = new User();
  confirmPassword?: string;

  err: string = '';

  myForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private authService: Auth,
    private router: Router , private toastr : ToastrService) { }

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({

      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    });
  }


  onRegister() {
  this.user = this.myForm.value;

  console.log(this.user); // 👈 IMPORTANT

  this.authService.registerUser(this.user).subscribe({
    next: (res) => {
      alert("veillez confirmer votre email");
      this.router.navigate(["/verif-email"]);
    },
    error: (err) => {
      console.log(err);
    }
  });
}

}


