let b=$request.body||"";let m=b.match(/token_online["'=:\s]+([A-Za-z0-9_\-\.%]+)/);
$notification.post("联通Token",m?"抓取成功":"没抓到",m?"去BoxJS看unicom_token_online":"body长度"+b.length);
if(m)$persistentStore.write(decodeURIComponent(m[1]),"unicom_token_online");
$done({});
