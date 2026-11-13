import { PickType } from '@nestjs/swagger';
import { UpdateBookDto } from './book.dto.js';
export class UpdateBookDtoExtended extends PickType(UpdateBookDto, [
    'title',
    'description',
    'isPublic',
    'picture',
    'rating'
]) {
    ebook;
    pagesCount;
    slug;
    author;
    readingTime;
    chapters;
    genres;
    mainGenre;
}
//# sourceMappingURL=book.types.js.map