const SUBJECT_TO_GENRE = [
    { match: /young.?adult|children|juvenile|fairy.?tale/i, genre: 'Young Adult' },
    { match: /fantasy/i, genre: 'Fantasy' },
    { match: /horror|gothic/i, genre: 'Horror' },
    { match: /romance|love.?stor/i, genre: 'Romance' },
    { match: /dystop/i, genre: 'Dystopia' },
    { match: /\bwar\b|military/i, genre: 'War' },
    { match: /histor/i, genre: 'Historical' },
    { match: /science.?fiction|\bsci-?fi\b/i, genre: 'Fiction' },
    {
        match: /\bscience\b|philosophy|nonfiction|essay|memoir|biography/i,
        genre: 'Science'
    },
    { match: /self.?help|self.?improv/i, genre: 'Self-improvement' },
    {
        match: /fiction|novel|adventure|comedy|drama|satire|mystery|crime|thriller/i,
        genre: 'Fiction'
    }
];
export function mapSubjectsToGenreNames(subjects) {
    const names = new Set();
    names.add('Classics');
    for (const subject of subjects) {
        for (const { match, genre } of SUBJECT_TO_GENRE) {
            if (match.test(subject)) {
                names.add(genre);
                break;
            }
        }
    }
    if (names.size < 2)
        names.add('Fiction');
    if (names.size < 2)
        names.add('Novels');
    return [...names];
}
//# sourceMappingURL=se-genre-map.js.map