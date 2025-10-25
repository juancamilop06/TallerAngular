import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css'
})
export class SerieList implements OnInit {
  series: Array<Serie> = [];
  averageSeasons: number = 0;
  selectedSerie: Serie | null = null;

  constructor(private serieService: SerieService) { }

  getSeries(): void {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
      this.calculateAverage();
    });
  }

  calculateAverage(): void {
    if (this.series.length > 0) {
      const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
      this.averageSeasons = total / this.series.length;
    }
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = this.selectedSerie?.id === serie.id ? null : serie;
  }

  ngOnInit(): void {
    this.getSeries();
  }
}