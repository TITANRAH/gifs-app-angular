import { Component, input } from "@angular/core";
import { Gif } from "../../../interfaces/gif.interface";
import GifListItemComponent from "../gif-list-item/gif-list-item.component";

@Component({
    selector: 'gif-list',
    templateUrl: './gif-list.component.html',
    imports: [GifListItemComponent],
})
export default class GifListComponent {
    gifs = input<Gif[]>([]);
}