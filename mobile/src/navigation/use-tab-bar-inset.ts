import { useContext } from 'react'
import { BottomTabBarHeightContext } from 'react-native-bottom-tabs'

const CONTENT_GAP = 12

/** Clearance above the system tab bar. `0` outside the tab navigator. */
export const useTabBarInset = () => {
	const height = useContext(BottomTabBarHeightContext)
	if (!height || height <= 0) return 0
	return height + CONTENT_GAP
}
