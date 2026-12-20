import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Página com as músicas para a Educação de Infância
@Component({
  imports: [RouterLink],
  selector: 'app-playlist',
  templateUrl: './playlist.html',
})
export class Playlist {}
