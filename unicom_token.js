let b=$request.body||"";let ks=[];b.split("&").forEach(p=>ks.push(p.split("=")[0]));
let m=b.match(/token_online=([^&]+)/);let a=b.match(/appId=([^&]+)/);
if(m)$persistentStore.write(decodeURIComponent(m[1])+(a?"#"+decodeURIComponent(a[1]):""),"unicom_token_online");
$notification.post("联通字段",ks.join(","),"");
$done({});
