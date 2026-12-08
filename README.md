# SecureShop (Android wrapper)

The SecureShop storefront (Next.js, static export) wrapped with Capacitor so GitHub Actions can build an installable APK.

- `app/`, `components/`, `public/` are the web app. `npm run build` exports it to `out/`.
- `capacitor.config.json` points Capacitor at `out/` with the app id `com.secureshop.app`.
- `.github/workflows/android.yml` builds the export, adds the Android shell, assembles a debug APK and attaches it to a GitHub release.

The APK is debug-signed. It installs on a phone that allows installs from outside the Play Store. Nothing here is published to the Play Store.
