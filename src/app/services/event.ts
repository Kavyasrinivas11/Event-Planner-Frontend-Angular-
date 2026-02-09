import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Event {
  
  private api = 'https://event-planner-backend-angular-3.onrender.com/events';

  constructor(private http: HttpClient) {}

  // getEvents() {
  //   return this.http.get<any[]>(this.api);
  // }

  getEvent(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  getEventsByUser(email: string) {
  return this.http.get<any[]>(`${this.api}?userEmail=${email}`);
}

  addEvent(event: any) {
    return this.http.post(this.api, event);
  }

  updateEvent(id: number, event: any) {
    return this.http.put(`${this.api}/${id}`, event);
  }

  deleteEvent(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

}
