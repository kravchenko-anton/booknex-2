# Как получить новые ключи Google для регистрации (Booknext)

Пошагово: создаёшь OAuth-клиенты в Google Cloud → копируешь ID в `.env` → для iOS ещё URL scheme → пересобираешь development build.

Прямая ссылка: [Google Cloud → Credentials](https://console.cloud.google.com/apis/credentials)

---

## 0. Один раз: проект и Consent Screen

1. Открой [Google Cloud Console](https://console.cloud.google.com/).
2. Сверху выбери проект (или **New Project** → имя `Booknext`).
3. Меню ☰ → **APIs & Services** → **OAuth consent screen**.
4. User type: **External** → Create.
5. App name: `Booknext`, User support email: свой email → Save.
6. Scopes: можно оставить default (email, profile, openid) → Save.
7. **Test users** → **Add users** → добавь свой Gmail (пока app в Testing, войти могут только они).
8. Publishing status пока оставь **Testing**.

Без test user вход с «чужого» Google-аккаунта будет блокироваться.

---

## 1. Web Client (обязателен — для backend и idToken)

Это главный ключ. Mobile шлёт `idToken` на backend, backend проверяет audience = **Web Client ID**.

1. [Credentials](https://console.cloud.google.com/apis/credentials) → **+ Create credentials** → **OAuth client ID**.
2. Application type: **Web application**.
3. Name: `Booknext Web`.
4. **Authorized JavaScript origins** (для сайта):
   - `http://localhost:3000`
   - твой прод-домен, например `https://booknext.anton-kravchenko.com`
5. **Authorized redirect URIs** — для текущего flow не обязательны (мы используем idToken), можно пусто.
6. **Create**.
7. Скопируй:
   - **Client ID** → `….apps.googleusercontent.com`
   - **Client secret** → только на backend / Railway, **не** в mobile-репо

### Куда вставить

| Куда | Переменная | Значение |
|---|---|---|
| `mobile/.env.local` | `GOOGLE_WEB_CLIENT_ID` | Client ID |
| `web/.env.local` | `CLIENT_ID` | тот же Client ID |
| `backend/.env` | `GOOGLE_CLIENT_ID` | тот же Client ID |
| `backend/.env` | `GOOGLE_CLIENT_SECRET` | Client secret |
| Railway (backend) | те же `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | |

Все три приложения должны использовать **один и тот же Web Client ID**.

---

## 2. iOS Client (обязателен для iPhone)

1. Credentials → **+ Create credentials** → **OAuth client ID**.
2. Application type: **iOS**.
3. Name: `Booknext iOS`.
4. Bundle ID: **`com.booknex.app`** (строго как в `app.config.ts`).
5. **Create**.
6. Открой созданный клиент и скопируй два поля:

| Поле в Google Console | Как выглядит | Куда |
|---|---|---|
| **Client ID** | `123-abc.apps.googleusercontent.com` | `GOOGLE_IOS_CLIENT_ID` |
| **iOS URL scheme** (Reversed client ID) | `com.googleusercontent.apps.123-abc` | `GOOGLE_IOS_URL_SCHEME` |

URL scheme = Client ID «задом наперёд» по точкам. Без него на iOS Google Sign-In не откроется.

### Куда вставить

`mobile/.env.local`:

```env
GOOGLE_WEB_CLIENT_ID=....apps.googleusercontent.com
GOOGLE_IOS_CLIENT_ID=....apps.googleusercontent.com
GOOGLE_IOS_URL_SCHEME=com.googleusercontent.apps.....
```

Для EAS Build (cloud) `.env.local` не попадает в билд. Добавь секреты:

```powershell
cd D:\projects\booknex-2\mobile
npx eas-cli@latest secret:create --name GOOGLE_WEB_CLIENT_ID --value "...." --type string
npx eas-cli@latest secret:create --name GOOGLE_IOS_CLIENT_ID --value "...." --type string
npx eas-cli@latest secret:create --name GOOGLE_IOS_URL_SCHEME --value "com.googleusercontent.apps...." --type string
```

Или: [expo.dev](https://expo.dev) → проект `booknex` → **Secrets**.

После смены `GOOGLE_IOS_URL_SCHEME` нужен **новый** iOS development build:

```powershell
cd D:\projects\booknex-2\mobile
npx eas-cli@latest build --platform ios --profile development
```

---

## 3. Android Client (когда будешь Android)

1. Узнай SHA-1 подписи:
   ```powershell
   cd D:\projects\booknex-2\mobile
   npx eas-cli@latest credentials -p android
   ```
2. Credentials → **OAuth client ID** → type **Android**.
3. Name: `Booknext Android`.
4. Package name: **`com.booknex.app`**.
5. SHA-1 fingerprint: вставь из шага 1.
6. Create.

Client ID Android в код класть не нужно — Google сверяет package + SHA-1 сам.  
На каждый SHA-1 (debug / EAS / Play App Signing) — отдельный Android client.

---

## 4. Итоговый чеклист «новые ключи»

- [ ] Consent Screen + test user (твой Gmail)
- [ ] Web OAuth client → `GOOGLE_WEB_CLIENT_ID` + secret на backend
- [ ] iOS OAuth client → `GOOGLE_IOS_CLIENT_ID` + `GOOGLE_IOS_URL_SCHEME`
- [ ] Значения в `mobile/.env.local` и в EAS Secrets
- [ ] Backend / Railway: `GOOGLE_CLIENT_ID` = Web Client ID
- [ ] Новый development build на iPhone (**не** Expo Go)
- [ ] (позже) Android OAuth client с SHA-1

---

## Частые ошибки

| Что видишь | Что не так |
|---|---|
| `RNGoogleSignin could not be found` | Запуск в Expo Go — нужен Booknext development build |
| Google sheet не открывается на iPhone | Нет / кривой `GOOGLE_IOS_URL_SCHEME` или билд без него |
| `Invalid google token` на API | Backend `GOOGLE_CLIENT_ID` ≠ Web Client ID из mobile |
| Access blocked / app not verified | Аккаунт не в Test users на Consent Screen |
| Android `DEVELOPER_ERROR` | Нет Android client с этим package + SHA-1 |

---

## Ссылки

- [Credentials](https://console.cloud.google.com/apis/credentials)
- [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent)
- [RN Google Sign-In: get config](https://react-native-google-signin.github.io/docs/setting-up/get-config-file)
