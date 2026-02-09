import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Event } from '../../services/event';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-form',
  imports: [FormsModule],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm implements OnInit {
  event: any = {
    eventName: '',
    location: '',
    date: '',
    organizer: '',
    status: 'Upcoming'
  };

  id: any;

  constructor(  private route: ActivatedRoute,  private eventService: Event,
    private router: Router
  ) {}

  loggedUser: any;

ngOnInit() {
  this.loggedUser = JSON.parse(localStorage.getItem('loggedUser') || '{}');

  this.id = this.route.snapshot.paramMap.get('id');
  if (this.id) {
    this.eventService.getEvent(this.id).subscribe(data => {
      this.event = data;
    });
  }
}

 save() {
  if (this.id) {
    this.eventService.updateEvent(this.id, this.event).subscribe(() => {
      alert('Event Updated successfully');
      this.router.navigate(['/events']);
    });
  } else {
    // ✅ attach logged-in user
    this.event.userEmail = this.loggedUser.email;

    this.eventService.addEvent(this.event).subscribe(() => {
      alert('Event Added successfully');
      this.router.navigate(['/events']);
    });
  }
}
  
  cancel() {
  this.router.navigate(['/events']);
}
}