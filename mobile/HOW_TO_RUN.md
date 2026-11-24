# Что сделать, чтобы приложение заработало на iPhone

Сейчас у тебя **две разные проблемы**. Их нельзя чинить одним действием.

| Ошибка | Смысл | Фикс |
|---|---|---|
| `RNGoogleSignin could not be found` | В установленном приложении **нет native-модуля** Google (или открыт Expo Go) | Открыть **Booknext** (dev build), не Expo Go. Если всё равно ошибка → **новый EAS build** с `GOOGLE_IOS_URL_SCHEME` |
| `GOOGLE_WEB_CLIENT_ID Required` | В JS не попали ключи | `EXPO_PUBLIC_*` в `.env.local` + перезапуск Metro |

---

## Чеклист (делай по порядку)

### 1. Убедись, что открыт правильный app

- На iPhone должен быть ярлык **Booknext** (development build с EAS).
- **Не** открывай **Expo Go**.
- Если Booknext ещё не установлен — скачай install-ссылку с [expo.dev](https://expo.dev) (проект booknex → Builds).

### 2. Перезапусти Metro с правильным режимом

В PowerShell:

```powershell
cd D:\projects\booknex-2\mobile
npx expo start --dev-client --clear --tunnel
```

На телефоне в Booknext подключись к этому серверу (QR / URL).

После правки `.env.local` Metro **обязательно** с `--clear`.

### 3. Проверь, что ключи в `.env.local`

Должны быть строки:

```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=...kb11l2....apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=...2fkhauf....apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME=com.googleusercontent.apps.316908522618-2fkhauf...
GOOGLE_IOS_URL_SCHEME=com.googleusercontent.apps.316908522618-2fkhauf...

# PostHog analytics (optional until you create a project)
EXPO_PUBLIC_POSTHOG_API_KEY=phc_...
EXPO_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

Без `EXPO_PUBLIC_` JS в development build часто **не видит** ключи (берёт старый embedded config из билда).

### 4. Один rebuild после native-зависимостей (Google + Apple + PostHog peers)

Нужен **новый** development build, если билд собран **до**:

- `@react-native-google-signin/google-signin` + `GOOGLE_IOS_URL_SCHEME`
- `expo-apple-authentication` + `ios.usesAppleSignIn`
- `posthog-react-native` peers (`expo-file-system`, `expo-localization`)
- `@expo/ui` (native SwiftUI / Jetpack Compose UI)
- `expo-updates` (EAS Update / OTA)

### OTA после билда (без нового `.ipa`)

Билд привязан к channel из `eas.json` (`development` / `preview` / `production`).

```powershell
cd D:\projects\booknex-2\mobile

# пуш JS/ассетов на устройства с development-билдом
npx eas-cli@latest update --channel development --message "описание фикса" --environment development
```

Для preview/production — тот же `channel`, что у профиля билда. Runtime = `appVersion` (`1.0.0`); после смены native / `version` нужен новый билд.

```powershell
cd D:\projects\booknex-2\mobile

# секреты для cloud build (один раз / обновить)
npx eas-cli@latest secret:create --name GOOGLE_WEB_CLIENT_ID --value "ТВОЙ_WEB_ID" --type string
npx eas-cli@latest secret:create --name GOOGLE_IOS_CLIENT_ID --value "ТВОЙ_IOS_ID" --type string
npx eas-cli@latest secret:create --name GOOGLE_IOS_URL_SCHEME --value "com.googleusercontent.apps.ТВОЙ_IOS_PREFIX" --type string
npx eas-cli@latest secret:create --name EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID --value "ТВОЙ_WEB_ID" --type string
npx eas-cli@latest secret:create --name EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID --value "ТВОЙ_IOS_ID" --type string
npx eas-cli@latest secret:create --name EXPO_PUBLIC_GOOGLE_IOS_URL_SCHEME --value "com.googleusercontent.apps.ТВОЙ_IOS_PREFIX" --type string
npx eas-cli@latest secret:create --name EXPO_PUBLIC_POSTHOG_API_KEY --value "phc_..." --type string
npx eas-cli@latest secret:create --name EXPO_PUBLIC_POSTHOG_HOST --value "https://us.i.posthog.com" --type string

npx eas-cli@latest build --platform ios --profile development
```

Поставь новый билд → снова шаг 2.

Email-логин при этом может работать уже на текущем билде после фикса `EXPO_PUBLIC_*`.

### 5. Backend / Railway

Чтобы Google/Apple-токены принимались сервером:

- `GOOGLE_CLIENT_ID` = **Web** Client ID (`kb11…`)
- `GOOGLE_CLIENT_SECRET` = web secret (`GOCSPX-…`)
- `APPLE_CLIENT_ID` = `com.booknex.app`

Локально — в `backend/.env`. На Railway — вручную те же переменные + redeploy. Примени Prisma migration `add_apple_auth_type`.

### 6. Google Cloud / Apple Developer

- OAuth consent screen → **Test users** → свой Gmail
- iOS client bundle: `com.booknex.app`
- Web client = тот, у которого есть secret
- Apple App ID: Sign In with Apple enabled (см. [`APPLE_AUTH.md`](./APPLE_AUTH.md))

---

## Ожидаемый результат

1. Booknext открывается без ZodError.
2. Email login работает.
3. Google login открывает sheet Google (только после билда с native module + url scheme).
4. Apple login на iOS (после билда с Apple capability).
5. События `mail-login` / `google-login` / `apple-login` / screen views в PostHog (если задан API key).

Подробно про ключи: [`GOOGLE_AUTH.md`](./GOOGLE_AUTH.md), [`APPLE_AUTH.md`](./APPLE_AUTH.md).
