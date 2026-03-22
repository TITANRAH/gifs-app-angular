import { Gif } from "../interfaces/gif.interface"
import { GiphyItem } from "../interfaces/giphy.interface"

export class GifMapper {
    static mapGiphyItemToGif(gif: GiphyItem): Gif {
        return {
            id: gif.id,
            title: gif.title,
            url: gif.images.fixed_height.url
        }
    }


    static mapGiphyItemsToGifs(gifs: GiphyItem[]): Gif[] {
        return gifs.map((gif) => this.mapGiphyItemToGif(gif));
    }
}

