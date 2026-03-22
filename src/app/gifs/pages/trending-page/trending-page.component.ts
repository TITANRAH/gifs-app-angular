import { Component, inject, signal } from '@angular/core';
import { Gif } from '../../interfaces/gif.interface';
import GifListComponent from '../../components/gif-list/gif-list/gif-list.component';
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'app-trending-page.component',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html',
})
export default class TrendingPageComponent {

  gifsService: GifsService = inject(GifsService);

  gifs = this.gifsService.trendingGifs;
}
