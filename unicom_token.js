let b=$request.body||"";let m=b.match(/token_online["'=:\s]+([A-Za-z0-9_\-\.%]+)/);let a=b.match(/appId["'=:\s]+([A-Za-z0-9_\-\.%]+)/);
if(m)$persistentStore.write(decodeURIComponent(m[1])+(a?"#"+decodeURIComponent(a[1]):""),"unicom_token_online");
$notification.post("联通Token",m?"抓取成功":"没抓到",a?"含appId":"无appId");
$done({});
