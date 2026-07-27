import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { RouterLink } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css'
})
export class MovieListComponent implements OnInit {

  movies: any[] = [];

constructor(
  private movieService: MovieService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {

    console.log('MovieList iniciado');

    this.movieService.getTopMovies()
      .subscribe({

       next: (data) => {

  this.movies = data.results;

  this.cdr.detectChanges();

  console.log('Películas cargadas:', this.movies);

}
      });

  }

}