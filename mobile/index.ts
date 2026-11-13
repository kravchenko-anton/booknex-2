import './src/configure-reanimated-logger'
import 'react-native-gesture-handler'
import './global.css'
import { cssInterop } from 'nativewind'
import { Svg } from 'react-native-svg'
import { registerRootComponent } from 'expo'

cssInterop(Svg, { className: 'style' })
import * as SplashScreen from 'expo-splash-screen'
import App from './src/App'

SplashScreen.preventAutoHideAsync().catch(() => undefined)

registerRootComponent(App)
