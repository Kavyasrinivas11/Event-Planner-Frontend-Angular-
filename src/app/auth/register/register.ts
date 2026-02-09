import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(private auth: Auth, private router: Router) {}

  register() {

    const { name, email, password } = this.user;

    // ✅ Empty field check
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Please fill in all fields: Name, Email, and Password.');
      return;
    }

    // ✅ Check if user already exists
    this.auth.checkUserExists(email.trim()).subscribe(existingUsers => {

      if (existingUsers.length > 0) {
        alert('User Already Exists.');
        return;
      }

      // ✅ Register new user
      this.auth.register(this.user).subscribe(() => {
        alert('Registered successfully');
        this.router.navigate(['/']);
      });

    });
  }
}
