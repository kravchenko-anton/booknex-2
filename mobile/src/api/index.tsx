import {
	AuthApi,
	BookApi,
	CatalogApi,
	DefaultApi,
	EbookApi,
	GenreApi,
	ImpressionApi,
	ParserApi,
	ReactionApi,
	RecommendationApi,
	StorageApi,
	UserApi
} from '@/shared/api-client'
import { env } from '@/env-config'
import axios from 'axios'
import { instance } from './interceptors'

const mobileInstance: any = instance
const serverUrl = env.SERVER_URL
const baseParameters = {
	basePath: serverUrl,
	isJsonMime: () => true
}
// Auth uses a bare axios client (no interceptors) so login/refresh never recurse.
const authAxios = axios.create({
	headers: { 'Content-Type': 'application/json' }
})
const auth = new AuthApi(baseParameters, serverUrl, authAxios)

const book = new BookApi(baseParameters, serverUrl, mobileInstance)

const catalog = new CatalogApi(baseParameters, serverUrl, mobileInstance)

const ebook = new EbookApi(baseParameters, serverUrl, mobileInstance)

const genre = new GenreApi(baseParameters, serverUrl, mobileInstance)

const parser = new ParserApi(baseParameters, serverUrl, mobileInstance)

const recommendation = new RecommendationApi(
	baseParameters,
	serverUrl,
	mobileInstance
)

const storage = new StorageApi(baseParameters, serverUrl, mobileInstance)

const user = new UserApi(baseParameters, serverUrl, mobileInstance)
const reaction = new ReactionApi(baseParameters, serverUrl, mobileInstance)
const impression = new ImpressionApi(baseParameters, serverUrl, mobileInstance)
const reading = new DefaultApi(baseParameters, serverUrl, mobileInstance)

export default {
	auth,
	book,
	catalog,
	ebook,
	genre,
	impression,
	parser,
	reaction,
	reading,
	recommendation,
	storage,
	user
}
