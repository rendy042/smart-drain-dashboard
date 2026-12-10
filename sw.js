self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) { data = { title: "Peringatan Smart Drain", body: event.data ? event.data.text() : "Ada peringatan kondisi drainase." }; }
  const title = data.title || "Peringatan Smart Drain";
  const options = { body: data.body || "Periksa dashboard Smart Drain.", icon: "/icon-192.png", badge: "/icon-192.png", tag: data.tag || "smart-drain-alert", renotify: true, data: { url: data.url || "/" } };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = event.notification.data && event.notification.data.url ? event.notification.data.url : "/";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) { if ("focus" in client) { client.navigate(target); return client.focus(); } }
    return clients.openWindow ? clients.openWindow(target) : undefined;
  }));
});
