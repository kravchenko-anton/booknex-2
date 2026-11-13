import { FindOneGenreOutput, ShortGenre } from './genre.dto.js';
import { GenreService } from './genre.service.js';
export declare class GenreController {
    private readonly genreService;
    constructor(genreService: GenreService);
    catalog(): Promise<ShortGenre[]>;
    byId(genreId: string): Promise<FindOneGenreOutput>;
}
