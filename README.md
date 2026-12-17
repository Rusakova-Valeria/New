# Пуш-уведомления (web)

Веб-страница получает FCM-токен браузера через Firebase Cloud Messaging, сохраняет его в Realtime Database, читает свою запись обратно и принимает уведомления.

| Файл | Назначение |
|---|---|
| `index.html` | вход через Google, получение токена, запись в базу и чтение из неё, приём сообщений на открытой странице |
| `firebase-messaging-sw.js` | приём сообщений в фоне |
| `firebase-config.js` | настройки проекта Firebase и VAPID-ключ |
| `manifest.json`, `icon-*.png` | установка на экран «Домой», на iPhone без неё уведомления не работают (нужна iOS 16.4+) |

## Настройка

1. [Firebase Console](https://console.firebase.google.com) → Настройки проекта → Общие → Web-приложение: скопируйте `firebaseConfig` в `firebase-config.js`.
2. Настройки проекта → Cloud Messaging → Web Push certificates: создайте пару ключей и вставьте её в `vapidKey`.
3. Authentication → Sign-in method: включите Google. В Settings → Authorized domains добавьте `ВАШ_ЛОГИН.github.io`.
4. Realtime Database → Rules: каждый пользователь пишет только свой токен. Добавьте блок `fcm_tokens` к своим правилам:

```json
{
  "rules": {
    "fcm_tokens": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

5. В репозитории: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

Для локального запуска: `python -m http.server 8000`, затем `http://localhost:8000`. Двойным щелчком открыть файл нельзя: service worker работает только по HTTPS или на localhost.

## Тестовое уведомление

1. Откройте сайт, войдите через Google, нажмите «Включить уведомления» и скопируйте токен.
2. Firebase Console → Messaging → новая кампания → Notifications: введите заголовок и текст.
3. Нажмите «Send test message», вставьте токен и отправьте.
4. Для проверки фонового режима сверните или закройте вкладку и отправьте ещё раз.
