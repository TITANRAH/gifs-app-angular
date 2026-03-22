import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import GifListComponent from '../../components/gif-list/gif-list/gif-list.component';
import { GifsService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search.component',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',

})
export default class SearchPageComponent {

  gifsService: GifsService = inject(GifsService);
  gifs = signal<Gif[]>([]);


  onSearch(query: string) {
    // en este caso el suscribe lo hago en el ts y no en el servicio
    return this.gifsService.searchGifs(query).subscribe((resp) => {
      this.gifs.set(resp);
    });

  }
}
