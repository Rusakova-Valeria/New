// Настройки проекта Firebase.
// Их читают и страница (index.html), и service worker (firebase-messaging-sw.js).

// Firebase Console → Настройки проекта → Общие → Ваши приложения → Web-приложение
self.firebaseConfig = {
  apiKey: "AIzaSyAUcH6yQjpYHDxyVT3--pVtMHcf7snj0hw",
  authDomain: "woow-764a0.firebaseapp.com",
  databaseURL: "https://woow-764a0-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "woow-764a0",
  storageBucket: "woow-764a0.firebasestorage.app",
  messagingSenderId: "232948770833",
  appId: "1:232948770833:web:a7b95739f13e3a52c2a9b0"
};

// Firebase Console → Настройки проекта → Cloud Messaging → Web Push certificates → Key pair
self.vapidKey = "BEb9lgKiarpkJYi2QEoWV6W7TppATOYU29Zg0CwIx-FYrIG-nM9IkqHBWReO-8sZPD1A1I68uujiIhhaDIB43aw";
