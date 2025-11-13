import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RatingPipe } from 'src/app/pipes/rating-pipe';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RatingPipe],
})
export class DetailsPage implements OnInit {
  movie: any;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {}

  ngOnInit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  if (!id) return; 

   this.movieService.getMovieDetails(id).subscribe((res: any) => {
    this.movie = res;
});
  }
}
