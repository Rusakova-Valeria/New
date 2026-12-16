// Service worker: принимает уведомления, когда страница закрыта или свёрнута.

// Клик по уведомлению открывает страницу.
// Обработчик должен стоять до подключения Firebase, иначе SDK перехватит событие.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const pages = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    const page = pages.find((p) => p.url.startsWith(self.registration.scope));
    return page ? page.focus() : clients.openWindow(self.registration.scope);
  })());
});

importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-messaging-compat.js');
importScripts('./firebase-config.js');

firebase.initializeApp(self.firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Фоновое сообщение:', payload);
  // Сообщения с блоком notification Firebase показывает сам.
  // Здесь показываем только те, где есть одни data, чтобы не было дублей.
  if (payload.notification) return;
  return self.registration.showNotification(payload.data?.title || 'Новое уведомление', {
    body: payload.data?.body || ''
  });
});
