// Укажите публичный HTTPS-адрес аудиопотока Icecast или другого радиосервера.
// Не добавляйте сюда пароли и ключи доступа: этот файл доступен посетителям.
window.RADIO_CONFIG = Object.freeze({
  streamUrl: "https://cerkov-nadyezhda.ru/stream/territory.mp3",
  stationName: "Территория гор",
  jingle: { title: "Территория гор", src: "audio/jingle-territoriya-gor.mp3" },
  tracks: [
    { title: "Благодарим", src: "audio/Zarya_Kavkaza_-_Blagodarim_80085520.mp3" },
    { title: "Сердце Кавказа", src: "audio/serdce-kavkaza.mp3" }
  ]
});
