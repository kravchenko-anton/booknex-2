export const appName = 'Booknext'
export const siteUrl = 'https://booknext.anton-kravchenko.com'
export const authorName = 'Anton Kravchenko'
export const authorSiteUrl = 'https://anton-kravchenko.com'
export const authorPersonId = `${authorSiteUrl}/#person`
export const mailLink = 'mailto:antkra3@st.amu.edu.pl'

export const socialLinks = {
	website: authorSiteUrl,
	linkedin: 'https://www.linkedin.com/in/anton-kravchenko-/',
	github: 'https://github.com/kravchenko-anton',
	repo: 'https://github.com/kravchenko-anton/booknex-2',
	telegram: 'https://t.me/AntonKravchenko10'
}

export const getTimeDate = (initialDate?: Date | string) => {
	if (initialDate) return new Date(initialDate)
	return new Date()
}
