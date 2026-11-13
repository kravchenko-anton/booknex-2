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
import { scheduleFallbackErrorReport } from '@/utils/error-tracking'
import { create } from 'axios'
import {
	enrichAxiosError,
	instance,
	markRequestStart
} from './interceptors'

const mobileInstance: any = instance
const serverUrl = env.SERVER_URL
const baseParameters = {
	basePath: serverUrl,
	isJsonMime: () => true
}
// Auth uses its own axios client (no refresh interceptor) so login/refresh
// never recurse, while still enriching errors for telemetry & dev logs.
const authAxios = create({
	headers: { 'Content-Type': 'application/json' }
})
authAxios.interceptors.request.use(markRequestStart)
authAxios.interceptors.response.use(
	response => response,
	error => {
		const { endpoint } = enrichAxiosError(error)
		scheduleFallbackErrorReport(error, {
			scope: error?.response ? 'api:auth-http' : 'api:auth-network',
			action: endpoint
		})
		return Promise.reject(error)
	}
)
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
