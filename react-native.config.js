/**
 * Yerel modül bağlama ayarları.
 *
 * Reklam (AdMob) yalnızca Android sürümünde var; iPhone sürümü reklamsız.
 * Kütüphane iOS derlemesine hiç bağlanmaz: App Store'da "veri toplanmıyor"
 * beyanı ve reklamsız, tacir olmayan dağıtım bu sayede mümkün.
 * (JS tarafında da yalnızca Android'de yüklenir; bkz. src/lib/ads.tsx.)
 */
module.exports = {
  dependencies: {
    "react-native-google-mobile-ads": {
      platforms: {
        ios: null,
      },
    },
  },
};
