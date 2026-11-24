# Sign in with Apple (Booknext mobile)

Native Apple Sign-In on iOS → `identityToken` → `POST /auth/apple-sign` on NestJS (same pattern as Google).

Android: Apple button is hidden (`expo-apple-authentication` is iOS-only).

---

## 1. Apple Developer

1. [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list) → App ID `com.booknex.app`.
2. Enable **Sign In with Apple**.
3. Save. For EAS/TestFlight the capability must be on the App ID used by the build.

No separate Services ID is required for the native iOS `identityToken` flow when `aud` is the bundle id.

---

## 2. Mobile env

Nothing Apple-specific beyond the rebuild. Bundle id is fixed in `app.config.ts`:

- `ios.bundleIdentifier`: `com.booknex.app`
- `ios.usesAppleSignIn`: `true`
- plugin: `expo-apple-authentication`

---

## 3. Backend env

| Variable | Value |
|---|---|
| `APPLE_CLIENT_ID` | `com.booknex.app` (JWT `aud`) |

Defaults to `com.booknex.app` if unset. Set explicitly on Railway.

---

## 4. Flow

1. Welcome → **Continue with Apple** (iOS only, when available).
2. Native sheet returns `identityToken`.
3. Mobile calls `POST /auth/apple-sign` with `{ socialId: identityToken }`.
4. Backend verifies JWT against Apple JWKS (`iss` = `https://appleid.apple.com`, `aud` = `APPLE_CLIENT_ID`).
5. Lookup/create user by Apple `sub` → `socialId`, `authType: apple`.
6. First registration needs `email` in the token; later logins only need `sub`.

---

## 5. Rebuild required

Sign In with Apple is a native capability. After adding the plugin / `usesAppleSignIn`, create a **new** development build (see [`HOW_TO_RUN.md`](./HOW_TO_RUN.md) rebuild section).
