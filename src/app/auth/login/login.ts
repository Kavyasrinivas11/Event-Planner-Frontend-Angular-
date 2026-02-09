import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterLink,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  login() {
    if (!this.email.trim() || !this.password.trim()) {
      alert('Please fill the form');
      return;
    }

  this.auth.login(this.email, this.password).subscribe(res => {
    if (res.length > 0) {
      // ✅ Save logged-in user
      localStorage.setItem('loggedUser', JSON.stringify(res[0]));

      this.router.navigate(['/events']);
    } else {
      alert('Invalid credentials');
    }
  });
}

}
