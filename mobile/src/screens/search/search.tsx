import { useTypedNavigation } from '@/hooks'
import { useTabBarInset } from '@/navigation/use-tab-bar-inset'
import { useSearch } from '@/screens/search/useSearch'
import { AnimatedPress, Loader } from '@/ui'
import CatalogList from '@/ui/book-lists/catalog-list'
import Header from '@/ui/header/header'
import NothingFount from '@/ui/nothing-fount'
import { fontSettings, fontSizes } from '@/ui/title/settings'
import { Color } from '@/shared/colors'
import { Close, Search as SearchIcon } from '@/shared/icons/react-native'
import { Controller } from 'react-hook-form'
import { TextInput, View } from 'react-native'

const Search = () => {
	const { searchTerm, books, booksLoading, control, clearSearch } = useSearch()
	const { navigate } = useTypedNavigation()
	const tabInset = useTabBarInset()

	return (
		<>
			<Header.Head className='flex-col items-stretch border-b-0 pb-0'>
				<Controller
					control={control}
					name='searchTerm'
					render={({ field: { value, onChange, onBlur } }) => (
						<View className='border-bordered border-b px-4 pb-3 pt-1'>
							<View className='bg-muted min-h-[48px] w-full flex-row items-center rounded-2xl px-3.5'>
								<SearchIcon width={20} height={20} color={Color.gray} />
								<TextInput
									autoFocus
									renderToHardwareTextureAndroid
									autoCapitalize='none'
									autoCorrect={false}
									returnKeyType='search'
									className='mx-3 flex-1 py-3'
									value={value}
									placeholderTextColor={Color.gray}
									placeholder='Books, authors, genres'
									keyboardAppearance='dark'
									style={{
										fontFamily: fontSettings.medium,
										fontSize: fontSizes.md,
										color: Color.white,
										lineHeight: 20
									}}
									onBlur={onBlur}
									onChangeText={onChange}
								/>
								{value ? (
									<AnimatedPress
										haptic='light'
										pressScale={0.88}
										pressTranslateY={0.5}
										hitSlop={10}
										accessibilityRole='button'
										accessibilityLabel='Clear search'
										onPress={clearSearch}
										className='bg-bordered h-7 w-7 items-center justify-center rounded-full'>
										<Close width={14} height={14} color={Color.white} />
									</AnimatedPress>
								) : null}
							</View>
						</View>
					)}
				/>
			</Header.Head>

			{searchTerm ? (
				<View className='flex-1' style={{ paddingBottom: tabInset }}>
					{booksLoading ? (
						<Loader />
					) : books ? (
						<CatalogList
							data={books}
							onElementPress={slug => navigate('Book', { slug })}
						/>
					) : (
						<NothingFount />
					)}
				</View>
			) : null}
		</>
	)
}

export default Search
