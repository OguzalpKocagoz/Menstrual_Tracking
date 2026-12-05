# App Store bilgileri (iOS)

App Store Connect'e elle girilecek metinler ve formlar. Açıklama metni
`listing.md` → "Tam açıklama" ile aynı; burada yalnızca App Store'a özgü
alanlar var.

> **Dikkat (Apple kuralı 2.3.10):** App Store metinlerinde, ekran
> görüntülerinde ve iPhone'da görünen uygulama metinlerinde Android, Google
> Play, Google Drive gibi başka platform adları geçmemeli; reklamdan da söz
> edilmemeli (iPhone sürümünde reklam yok). Açıklamayı yapıştırmadan önce
> bu kelimeler için kontrol et.

Görseller:
- Uygulama simgesi: `assets/icon.png` (1024×1024, derlemeden otomatik gelir)
- Ekran görüntüleri: 6.9" iPhone (1320×2868 ya da 1290×2796), en az 1, en
  çok 10. Gerçek iPhone'da TestFlight derlemesinden alınacak.
- iPad desteği kapalı (`supportsTablet: false`) → iPad görüntüsü gerekmez.

---

## Türkçe (tr)

| Alan | Sınır | Değer |
|---|---|---|
| Ad | 30 | `Döngüm: Adet Takvimi` |
| Alt başlık | 30 | `Adet takvimi, telefonunda` |
| Anahtar kelimeler | 100 | `regl,adet,döngü,takip,ovülasyon,doğurganlık,yumurtlama,kadın,sağlık,hatırlatma,takvim` |
| Tanıtım metni | 170 | `Adetini, doğurgan pencereni ve belirtilerini takip et. Hesap yok; kayıtların yalnızca telefonunda kalır.` |

## English (en-US)

| Field | Limit | Value |
|---|---|---|
| Name | 30 | `Döngüm: Period Tracker` |
| Subtitle | 30 | `Private period tracker` |
| Keywords | 100 | `period,cycle,menstrual,ovulation,fertility,calendar,pms,women,health,reminder,tracker,private` |
| Promotional text | 170 | `Track your period, fertile window and symptoms. No account needed; your entries stay on your phone.` |

---

## Genel ayarlar

| Alan | Değer |
|---|---|
| Birincil kategori | Sağlık ve Fitness (Health & Fitness) |
| İkincil kategori | Tıp (Medical) — isteğe bağlı |
| Fiyat | Ücretsiz |
| Uygulama içi satın alma | Yok |
| Gizlilik politikası URL'si | https://oguzalpkocagoz.github.io/Menstrual_Tracking/privacy-ios.html (iPhone'a özel; Android, Google ve reklam geçmez) |
| Destek URL'si | Aynı adres ya da `mailto:` yerine bir web sayfası (Apple web adresi ister) |
| Telif hakkı | `2026 Oğuzalp Kocagöz` |

### Yaş derecelendirmesi anketi

- Tıbbi/Tedavi bilgisi: **Seyrek/Hafif** (döngü ve doğurganlık bilgisi)
- Diğer bütün içerik türleri (şiddet, cinsellik, kumar, vb.): **Yok**
- Sınırsız web erişimi: **Hayır**
- Beklenen sonuç: 12+ civarı.

### İhracat uyumluluğu (şifreleme)

`ITSAppUsesNonExemptEncryption = false` app.json'da ayarlı; App Store Connect
her yüklemede sormaz.

---

## App Privacy ("Gizlilik etiketleri")

iPhone sürümünde reklam ya da analiz kütüphanesi yok (AdMob yalnızca Android
derlemesine bağlanır, bkz. `react-native.config.js`). Döngü kayıtları telefondan
çıkmaz. Bu yüzden App Store Connect'te:

- **"Veri toplanmıyor" (Data Not Collected)** seçilir.
- Takip (ATT) izni istenmez.

### Tacir (DSA) beyanı

iPhone sürümü para kazanmıyor (reklam yok, satın alma yok) → App Store
Connect'te **tacir değil** beyan edilir; AB'de adres gösterilmez. Reklam ya da
satın alma eklenirse beyan güncellenmeli.

---

## Derleme (Apple hesabı onaylandıktan sonra)

```
npx eas-cli@latest build --platform ios --profile production
npx eas-cli@latest submit --platform ios
```

İlk derlemede EAS, Apple hesabına giriş isteyip sertifika ve profilleri
kendisi oluşturur; Mac gerekmez. Yüklenen derleme TestFlight'a düşer,
iPhone'a TestFlight uygulamasıyla kurulur.
