const { AndroidConfig, withInfoPlist, withStringsXml } = require("expo/config-plugins");

/**
 * Telefonda görünen uygulama adı ("Döngüm").
 *
 * app.json'daki `name` bilerek ASCII ("Dongum"): iOS proje ve şema adları ondan
 * türetiliyor ve EAS derleme sunucusu Türkçe harfleri yerel Expo'dan farklı
 * sadeleştiriyordu ("Dngm" ↔ "Dongum"); şema bulunamadığı için iOS derlemesi
 * başlamadan duruyordu. Teknik ad ASCII kalır, kullanıcının gördüğü ad bu
 * eklentiyle Türkçe karakterleriyle yazılır:
 * - iOS: CFBundleDisplayName (ana ekrandaki ad)
 * - Android: strings.xml içindeki app_name (başlatıcıdaki ad)
 */
module.exports = function withDisplayName(config, { name }) {
  config = withInfoPlist(config, (mod) => {
    mod.modResults.CFBundleDisplayName = name;
    return mod;
  });
  config = withStringsXml(config, (mod) => {
    mod.modResults = AndroidConfig.Strings.setStringItem(
      [AndroidConfig.Resources.buildResourceItem({ name: "app_name", value: name })],
      mod.modResults,
    );
    return mod;
  });
  return config;
};
