// ЕДИНСТВЕННЫЙ файл, который нужно изменить: вставьте данные своего проекта Firebase.
// Его читают и страница (index.html), и service worker (firebase-messaging-sw.js).

// Firebase Console → Настройки проекта → Общие → Ваши приложения → Web-приложение
self.firebaseConfig = {
  apiKey: "ВАШ_API_KEY",
  authDomain: "ВАШ_ПРОЕКТ.firebaseapp.com",
  databaseURL: "https://ВАШ_ПРОЕКТ-default-rtdb.firebaseio.com",
  projectId: "ВАШ_ПРОЕКТ",
  storageBucket: "ВАШ_ПРОЕКТ.firebasestorage.app",
  messagingSenderId: "ВАШ_SENDER_ID",
  appId: "ВАШ_APP_ID"
};

// Firebase Console → Настройки проекта → Cloud Messaging → Web Push certificates → Key pair
self.vapidKey = "ВАШ_VAPID_KEY";
