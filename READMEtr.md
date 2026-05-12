# Phonebook

React, Vite, Redux Toolkit ve Redux Persist ile geliştirilmiş bir telefon rehberi uygulaması. Uygulama kişi ekleme, ada göre filtreleme ve kayıtlı kişileri silme işlemlerini destekler. Kişi listesi sayfa yenilendiğinde kaybolmaması için yerel depolamada saklanır.

## Özellikler

- İsim ve telefon numarası ile kişi ekleme
- Formik ve Yup ile form doğrulama
- Ada göre kişi arama
- Kayıtlı kişileri silme
- Redux Persist ile kişi listesini localStorage içinde saklama
- Kişi kaydedildiğinde sağ üstte başarı bildirimi gösterme
- CSS Modules ile responsive arayüz
- Contacts ve filters için ayrı Redux slice yapısı

## Kullanılan Teknolojiler

- React
- Vite
- Redux Toolkit
- React Redux
- Redux Persist
- Formik
- Yup
- React Hot Toast
- React Icons
- CSS Modules

## Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Projeyi build edin:

```bash
npm run build
```

Lint kontrolünü çalıştırın:

```bash
npm run lint
```

## Proje Yapısı

```txt
src/
  components/
    App/
      App.jsx
      App.module.css
    Contact/
      Contact.jsx
      Contact.module.css
    ContactForm/
      ContactForm.jsx
      ContactForm.module.css
    ContactList/
      ContactList.jsx
      ContactList.module.css
    SearchBox/
      SearchBox.jsx
      SearchBox.module.css
  redux/
    contactsSlice.js
    filtersSlice.js
    store.js
  index.css
  main.jsx
```

Her bileşen kendi klasöründe yer alır. JSX dosyası ve CSS module dosyası aynı klasör içinde tutulur.

## Durum Yönetimi

Uygulama durumu Redux Toolkit ile yönetilir.

```js
{
  contacts: {
    items: []
  },
  filters: {
    name: ''
  }
}
```

Contacts slice içinde:

- `addContact`
- `deleteContact`
- `selectContacts`

Filters slice içinde:

- `changeFilter`
- `selectNameFilter`

bulunur.

## Veri Saklama

Redux Persist ayarları `src/redux/store.js` dosyasında yapılır. Contacts slice içinden yalnızca `items` alanı localStorage içinde saklanır.

```js
whitelist: ['items']
```

`main.jsx` içinde uygulama `PersistGate` ile sarılır. Böylece kayıtlı kişiler arayüz render edilmeden önce Redux state içine yüklenir.

## Not

Geliştirme sırasında eski test kayıtları görünürse tarayıcı localStorage alanındaki `persist:contacts` kaydını silip sayfayı yenileyebilirsiniz.
