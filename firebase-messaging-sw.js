/* Service worker notifikasi MOLA TINANGKUNG.
   File ini harus berada di folder yang sama dengan Index.html pada GitHub Pages. */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAFaAwbw5j8TX43_Q7R6OQD2h7bRqhi8_A',
  authDomain: 'mola-tinangkung.firebaseapp.com',
  projectId: 'mola-tinangkung',
  storageBucket: 'mola-tinangkung.firebasestorage.app',
  messagingSenderId: '1023535186643',
  appId: '1:1023535186643:web:d5b3cd2898967b17fdca26',
  measurementId: 'G-4BZ5DBVHY7'
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || 'MOLA TINANGKUNG';
  const options = {
    body: (payload.notification && payload.notification.body) || 'Ada laporan atau pembaruan baru.',
    icon: './favicon.ico',
    badge: './favicon.ico',
    data: { url: './#petugas', ...(payload.data || {}) },
    tag: (payload.data && payload.data.tag) || 'mola-notification'
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || './#petugas', self.location.href).href;
  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
