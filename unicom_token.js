let body=$request.body||"";
let m=body.match(/token_online=([^&]+)/);
if(m){$persistentStore.write(decodeURIComponent(m[1]),"unicom_token_online");$notification.post("联通Token","抓取成功","去BoxJS数据查看unicom_token_online");}
$done({});
