import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService } from '../services/movie'; 
import { RatingPipe } from '../pipes/rating-pipe';
import { HighlightDirective } from '../directives/highlights';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RatingPipe, HighlightDirective]
})
export class HomePage implements OnInit {
  movies: any[] = [];
  loading = true;

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movieService.getPopularMovies().subscribe({
      next: (res) => {
        this.movies = res.results || [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  openDetails(id: number) {
    this.router.navigate(['/details', id]);
  }
  goToDetails(id: number) {
  this.router.navigate(['/details', id]);}
}
