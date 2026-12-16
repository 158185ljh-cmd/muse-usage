let c=($request.headers&&( $request.headers.Cookie||$request.headers.cookie))||"";
let k=c.match(/pt_key=([^;]+)/),p=c.match(/pt_pin=([^;]+)/);
if(k&&p){$persistentStore.write("pt_key="+k[1]+";pt_pin="+p[1]+";","jd_cookie");$notification.post("京东Cookie","抓取成功","去BoxJS复制jd_cookie");}
$done({});
