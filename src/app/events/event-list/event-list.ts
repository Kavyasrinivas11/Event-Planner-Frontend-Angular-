import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Event } from '../../services/event';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-event-list',
  imports: [RouterLink,CommonModule,],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  events: any[] = [];
  loggedUser: any;

  constructor(private eventService: Event) {}

  ngOnInit() {
    this.loggedUser = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    this.loadEvents();
  }

  loadEvents() {
    this.eventService
      .getEventsByUser(this.loggedUser.email)
      .subscribe(data => {
        this.events = data;
      });
  }

  delete(id: number) {
    this.eventService.deleteEvent(id).subscribe(() => {
      alert('Event Deleted successfully');
      this.loadEvents();
    });
  }
}