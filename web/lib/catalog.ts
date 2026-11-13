import { env } from '../env-config'

export type PickOfTheWeek = {
	picture: string
	slug?: string
	id?: string
}

export async function getPicksOfTheWeek(): Promise<PickOfTheWeek[]> {
	try {
		const response = await fetch(`${env.SERVER_URL}/catalog/picks-of-the-week`, {
			next: { revalidate: 3600 }
		})
		if (!response.ok) return []
		return (await response.json()) as PickOfTheWeek[]
	} catch {
		return []
	}
}
