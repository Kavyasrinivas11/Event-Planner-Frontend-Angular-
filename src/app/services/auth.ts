import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private api = 'https://event-planner-backend-angular-3.onrender.com/users';

  constructor(private http: HttpClient) {}

  register(user: any) {
    return this.http.post(this.api, user);
  }
checkUserExists(email: string) {
  return this.http.get<any[]>(`http://localhost:3000/users?email=${email}`);
}

  login(email: string, password: string) {
    return this.http.get<any[]>(
      `${this.api}?email=${email}&password=${password}`
    );
  }
}
