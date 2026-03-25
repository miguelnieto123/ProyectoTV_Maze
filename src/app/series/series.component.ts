import { Component, EventEmitter, OnInit } from '@angular/core';
import { TvmazeService } from '../services/tvmaze.service';

@Component({
  selector: 'app-series',
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.scss']
})
export class SeriesComponent implements OnInit {

  show: any;
  episodes: any[] = [];
  seasons: any[]=[];
  crew: any[] = [];
selectedSeason: number | null = null ;
filteredEpisodes: any[] = [];
 loading = true;

  constructor(private tvService: TvmazeService) {}

  ngOnInit(): void {

  this.tvService.getShow().subscribe(data => {
    this.show = data;
    this.loading = false;
  });

  this.tvService.getEpisodes().subscribe(data => {
  console.log(data);
  this.episodes = data;

    this.seasons = [...new Set(this.episodes.map(ep => ep.season))];

    this.selectedSeason = this.seasons[0];

    this.filterEpisodes();
  });

  this.tvService.getCrew().subscribe(data => {
    this.crew = data;
  });
}
selectSeason(season: number){


  if(this.selectedSeason === season){
    this.selectedSeason = null;
    this.filteredEpisodes = [];
  }else{

    this.selectedSeason = season;
    this.filterEpisodes();
  }
}
filterEpisodes(){
  this.filteredEpisodes = this.episodes.filter(
    ep => ep.season === this.selectedSeason
  );
}
}
