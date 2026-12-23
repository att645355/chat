// service worker: push notifications for the chat
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });

self.addEventListener("push", function(event){
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch(e){ data = {body: (event.data && event.data.text && event.data.text()) || ""}; }
  var title = data.title || "رسالة جديدة";
  var body  = data.body || "عندك رسالة جديدة";
  event.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: "chat-msg",
    renotify: true,
    data: {url: "./"}
  }));
});

self.addEventListener("notificationclick", function(event){
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({type:"window", includeUncontrolled:true}).then(function(list){
      for(var i=0;i<list.length;i++){
        if("focus" in list[i]) return list[i].focus();
      }
      if(self.clients.openWindow) return self.clients.openWindow(event.notification.data && event.notification.data.url || "./");
    })
  );
});
