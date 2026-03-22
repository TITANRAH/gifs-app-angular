import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';


/** Restaura el historial en memoria para que el menú y los computed vean las keys tras recargar. */
const hydrateSearchHistoryFromStorage = () => {
    const raw = localStorage.getItem('searchHistory') || '{}';
    const parsed = JSON.parse(raw) as Record<string, Gif[]>;
    return parsed;
}

@Injectable({ providedIn: 'root' })
export class GifsService {

    private http = inject(HttpClient);
    trendingGifs = signal<Gif[]>([]);

    // para guardar el historial de búsquedas
    searchHistory = signal<Record<string, Gif[]>>(hydrateSearchHistoryFromStorage())
    // para obtener las claves del historial de búsquedas
    // usar computed solo cuando sea un valor derivado de una señal si no es derviado no usar y usar signal
    searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

    constructor() {
        this.loadTrendingGifs();
    }

    // para guardar el historial de búsquedas en el localStorage
    // el effect se ejecuta cuando el valor de la señal cambia
    // se usa solo con signals
    // si se usa con computed, se ejecuta cuando el valor de la computada cambia
    // el searchHistory es el historial de búsquedas

    // este efecto se ejecuta cada vez que cambia el valor de la señal searchHistory
    // esto tiene nombre pero da igual se ejecuta cada vez que cambie el valor de this.searchHistory()
    _persistHistory = effect(() => {
        const historyString = JSON.stringify(this.searchHistory());
        localStorage.setItem('searchHistory', historyString);
    })



    /** Carga los gifs trending. */
    // y va en el constructor porque es una tarea que se debe hacer al arrancar la aplicación
    loadTrendingGifs() {

        const url = `${environment.giphyApiUrl}/gifs/trending`;
        return this.http.get<GiphyResponse>(url, {
            params: {
                api_key: environment.giphyApiKey,
                limit: 10
            }
        }).subscribe((resp) => {
            const gifs = GifMapper.mapGiphyItemsToGifs(resp.data);
            this.trendingGifs.set(gifs);
            console.log('gifs ->', this.trendingGifs());
        })
    }

    searchGifs(query: string): Observable<Gif[]> {
        const url = `${environment.giphyApiUrl}/gifs/search`;
        return this.http.get<GiphyResponse>(url, {
            params: {
                api_key: environment.giphyApiKey,
                limit: 10,
                q: query
            }
        }).pipe(
            // mapear los gifs a la interfaz Gif
            map((resp: GiphyResponse) => GifMapper.mapGiphyItemsToGifs(resp.data)),
            // actualizar el historial de búsquedas
            // el tap sirve para ejecutar una acción cuando el observable emite un valor
            // e este caso se ejecuta cuando el observable emite un valor y se actualiza el historial de búsquedas
            // HTTP devuelve respuesta
            // → map la convierte en [gif1, gif2, gif3]
            // → tap recibe [gif1, gif2, gif3] y hace: guardar en historial usando .update en la señal searchHistory
            // → subscribe recibe los mismos [gif1, gif2, gif3]
            // en este caso la suscripcion se hace en el componente y no en el servicio
            tap((gifs: Gif[]) => {
                const key = query.toLowerCase();
                this.searchHistory.update((history) => ({
                    ...history,
                    [key]: gifs,
                }));
            })
        );
    }


    /** Lee del signal (hidratado al arrancar desde localStorage). */
    // se llena el signal desde el localStorage al arrancar la aplicación
    // este metodo se usa en el componente para obtener el historial de búsquedas por query
    // y como searchHistory ya esta lleno desde el localStorage al arrancar la aplicación, no hace falta hacer nada mas
    getHistoryByQuery(query: string | undefined): Gif[] {
        if (!query) return [];
        const key = query.toLowerCase();
        return this.searchHistory()[key] ?? [];
    }
}


