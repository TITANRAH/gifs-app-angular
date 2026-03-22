import { GifsService } from "@/app/gifs/services/gifs.service";
import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";

interface MenuOptions {
    label: string;
    subLabel: string;
    router: string;
    icon: string;
}

@Component({
    imports: [RouterLink, RouterLinkActive],
    selector: 'gifs-side-menu-options',
    templateUrl: './gifs-side-menu-options.component.html',
})
export default class GifsSideMenuOptionsComponent {

    gifsService: GifsService = inject(GifsService);
    searchHistoryKeys = this.gifsService.searchHistoryKeys;

    menuOptions: MenuOptions[] = [
        {
            label: 'Trending',
            subLabel: 'Gifs Populares',
            router: '/dashboard/trending',
            icon: 'fa-solid fa-chart-line'
        },
        {
            label: 'Search',
            subLabel: 'Buscar Gifs',
            router: '/dashboard/search',
            icon: 'fa-solid fa-magnifying-glass'
        }
    ]
 }
