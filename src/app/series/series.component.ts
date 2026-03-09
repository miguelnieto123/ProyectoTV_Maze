import { Component, OnInit } from '@angular/core';
import { TvmazeService } from '../services/tvmaze.service';

@Component({
  selector: 'app-series',
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.scss']
})
export class SeriesComponent implements OnInit {

  show: any;
  episodes: any[] = [];
  crew: any[] = [];

  constructor(private tvService: TvmazeService) {}

  ngOnInit(): void {

    this.tvService.getShow().subscribe(data => {
      this.show = data;
    });

    this.tvService.getEpisodes().subscribe(data => {
      this.episodes = data;
    });

    this.tvService.getCrew().subscribe(data => {
      this.crew = data;
    });

  }
}
