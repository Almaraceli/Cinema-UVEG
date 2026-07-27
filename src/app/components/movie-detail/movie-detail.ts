import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css'
})


export class MovieDetailComponent implements OnInit {

  movie: any;


 constructor(
  private route: ActivatedRoute,
  private movieService: MovieService,
  private cdr: ChangeDetectorRef
) {}


  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );


    console.log("ID película:", id);


    this.movieService.getMovieDetail(id)
      .subscribe({

     next: (data) => {

  this.movie = data;

  this.cdr.detectChanges();

  console.log("Detalle película:", this.movie);

}

      });

  }

}