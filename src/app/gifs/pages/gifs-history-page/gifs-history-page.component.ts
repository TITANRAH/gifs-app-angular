import { Component, computed, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";
import { GifsService } from "../../services/gifs.service";
import GifListComponent from "../../components/gif-list/gif-list/gif-list.component";

@Component({
    selector: 'gifs-history-page',
    templateUrl: './gifs-history-page.component.html',
    imports: [GifListComponent],
})
export default class GifsHistoryPageComponent {

    gifsService: GifsService = inject(GifsService);

    // para obtener el query de la url
    // y usarlo en el template
    // el toSignal es un hook que me permite obtener el valor de la query
    // y usarlo en el template
    // el map es un operador que me permite transformar el valor de la query
    // en el template
    // el params es un observable que me permite obtener los parametros de la url
    query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])))
    
    // para obtener los gifs por query
    // el gifsService es el servicio que me permite obtener los gifs por query
    // el query es el query de la url
    // el getHistoryByQuery es el método que me permite obtener los gifs por query
    // el gifsByKey es el valor de los gifs por query
    // el computed es un hook que me permite obtener el valor de los gifs por query
    gifsByKey = computed(() => this.gifsService.getHistoryByQuery(this.query()))
}

