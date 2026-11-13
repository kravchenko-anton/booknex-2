import { Color } from '@/shared/colors'
import { fontSettings } from '@/ui/title/settings'
import { reportError } from '@/utils/error-tracking'
import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

interface ErrorBoundaryProps {
	children: ReactNode
}

interface ErrorBoundaryState {
	error: Error | null
	recordId?: string
}

export class AppErrorBoundary extends Component<
	ErrorBoundaryProps,
	ErrorBoundaryState
> {
	state: ErrorBoundaryState = {
		error: null,
		recordId: undefined
	}

	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		return { error }
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		const record = reportError(error, {
			scope: 'react:error-boundary',
			level: 'fatal',
			action: 'Render screen component',
			extra: {
				componentStack: info.componentStack
			}
		})
		if (record?.id) {
			this.setState({ recordId: record.id })
		}
	}

	private handleReset = () => {
		this.setState({ error: null, recordId: undefined })
	}

	render() {
		const { error, recordId } = this.state
		if (!error) return this.props.children

		return (
			<View
				style={{
					flex: 1,
					backgroundColor: Color.black,
					justifyContent: 'center',
					alignItems: 'center',
					paddingHorizontal: 24
				}}>
				<View
					style={{
						width: '100%',
						maxWidth: 380,
						backgroundColor: Color.muted,
						borderColor: Color.bordered,
						borderWidth: 1,
						borderRadius: 16,
						padding: 20,
						gap: 12
					}}>
					<Text
						style={{
							color: Color.danger,
							fontSize: 18,
							fontFamily: fontSettings.bold
						}}>
						Something went wrong
					</Text>
					<Text
						style={{
							color: Color.white,
							fontSize: 14,
							lineHeight: 20,
							fontFamily: fontSettings.regular
						}}>
						An unexpected error interrupted this screen.
					</Text>
					{__DEV__ && (
						<View
							style={{
								backgroundColor: Color.black,
								borderColor: Color.bordered,
								borderWidth: 1,
								borderRadius: 10,
								padding: 12,
								gap: 4
							}}>
							{recordId ? (
								<Text
									style={{
										color: Color.gray,
										fontSize: 12,
										fontFamily: fontSettings.medium
									}}>
									{recordId}
								</Text>
							) : null}
							<Text
								style={{
									color: Color.white,
									fontSize: 12,
									fontFamily: fontSettings.regular
								}}>
								{error.message || error.name}
							</Text>
						</View>
					)}
					<TouchableOpacity
						onPress={this.handleReset}
						activeOpacity={0.8}
						style={{
							marginTop: 4,
							backgroundColor: Color.primary,
							borderRadius: 10,
							paddingVertical: 12,
							alignItems: 'center'
						}}>
						<Text
							style={{
								color: Color.white,
								fontSize: 15,
								fontFamily: fontSettings.medium
							}}>
							Try again
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		)
	}
}
