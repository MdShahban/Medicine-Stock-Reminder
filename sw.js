self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("push",function(e){
var d={title:"Medicine Stock Reminder",body:""};
try{d=e.data.json()}catch(x){if(e.data)d.body=e.data.text()}
e.waitUntil(self.registration.showNotification(d.title||"Medicine Stock Reminder",{body:d.body,icon:"icon-192.png",badge:"icon-192.png",tag:"msr-reminder",renotify:true}))});
self.addEventListener("notificationclick",function(e){
e.notification.close();
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
for(var i=0;i<l.length;i++){if("focus" in l[i])return l[i].focus()}
return clients.openWindow("./")}))});
