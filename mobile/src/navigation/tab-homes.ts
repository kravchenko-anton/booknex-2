export type TabRootName = 'Featured' | 'Search' | 'Library' | 'Profile'

export type TabHomeName =
	| 'FeaturedHome'
	| 'SearchHome'
	| 'LibraryHome'
	| 'ProfileHome'

export const tabHomeByRoot: Record<TabRootName, TabHomeName> = {
	Featured: 'FeaturedHome',
	Search: 'SearchHome',
	Library: 'LibraryHome',
	Profile: 'ProfileHome'
}
