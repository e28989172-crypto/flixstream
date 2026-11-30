
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyA6Boo_uo8Ttw9GXd0GB16f6VTucF0s904",
  authDomain: "flixstream-b6d48.firebaseapp.com",
  projectId: "flixstream-b6d48",
  storageBucket: "flixstream-b6d48.firebasestorage.app",
  messagingSenderId: "161127372124",
  appId: "1:161127372124:web:5c91328cf68bd2b8021d99"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "NUVIFLICKHUB";

  const options = {
    body: payload.notification?.body || "Nayi update aa gayi hai!",
    icon: "/flixstream/favicon.png",
    image: payload.notification?.image || payload.data?.image || undefined,
    data: {
      link: payload.data?.link || "/flixstream/"
    }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const link = event.notification.data?.link || "/flixstream/";

  event.waitUntil(clients.openWindow(link));
});
