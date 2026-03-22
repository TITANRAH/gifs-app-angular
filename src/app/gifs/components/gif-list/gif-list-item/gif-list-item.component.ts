import { Component, input } from "@angular/core";

@Component({
    selector: 'gif-list-item',
    templateUrl: './gif-list-item.component.html',
    imports: [],
})
export default class GifListItemComponent {
    public url = input<string>();
}