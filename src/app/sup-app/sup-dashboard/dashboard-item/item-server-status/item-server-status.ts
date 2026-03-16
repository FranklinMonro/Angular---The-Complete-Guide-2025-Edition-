import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'item-server-status',
  imports: [],
  templateUrl: './item-server-status.html',
  styleUrls: ['./item-server-status.css'],
})
export class ItemServerStatusComponent implements OnInit {
  currentStatus: 'online' | 'offline' | 'unknown' = 'offline';

  ngOnInit(): void {
    setInterval(() => {
      const randomStatusNumber = Math.random();
      if (randomStatusNumber < 0.5) {
        this.currentStatus = 'online';
      } else if (randomStatusNumber < 0.9) {
        this.currentStatus = 'offline';
      } else {
        this.currentStatus = 'unknown';
      }
    }, 5000);
  }
}
