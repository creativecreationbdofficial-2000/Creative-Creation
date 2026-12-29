const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...headers}});
const encoder=new TextEncoder();
const b64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const fromB64url=value=>Uint8Array.from(atob(value.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-value.length%4)%4)),c=>c.charCodeAt(0));
async function key(secret){return crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"])}
async function makeSession(secret){const payload=b64url(encoder.encode(JSON.stringify({role:"admin",exp:Date.now()+8*60*60*1000})));const sig=await crypto.subtle.sign("HMAC",await key(secret),encoder.encode(payload));return payload+"."+b64url(sig)}
async function validSession(request,secret){try{const cookie=request.headers.get("Cookie")||"";const token=cookie.split(";").map(x=>x.trim()).find(x=>x.startsWith("cc_admin="))?.slice(9);if(!token)return false;const [payload,signature]=token.split(".");if(!payload||!signature)return false;if(!await crypto.subtle.verify("HMAC",await key(secret),fromB64url(signature),encoder.encode(payload)))return false;const data=JSON.parse(new TextDecoder().decode(fromB64url(payload)));return data.role==="admin"&&data.exp>Date.now()}catch{return false}}
function cookie(value,maxAge){return "cc_admin="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+maxAge}
async function readJson(request){try{return await request.json()}catch{return {}}}
export async function onRequest({request,env,next}) {
 const url=new URL(request.url);
 if(url.pathname==="/api/admin/login"&&request.method==="POST"){
  if(!env.ADMIN_PASSWORD||!env.ADMIN_SESSION_SECRET)return json({error:"Admin login is not configured. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET as Pages secrets."},503);
  const body=await readJson(request),supplied=encoder.encode(String(body.password||"")),expected=encoder.encode(env.ADMIN_PASSWORD);
  const a=new Uint8Array(await crypto.subtle.digest("SHA-256",supplied)),b=new Uint8Array(await crypto.subtle.digest("SHA-256",expected));let diff=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)diff|=(a[i%a.length]||0)^(b[i%b.length]||0);
  if(diff!==0)return json({error:"Incorrect admin password."},401);
  return json({ok:true},200,{"set-cookie":cookie(await makeSession(env.ADMIN_SESSION_SECRET),28800)});
 }
 if(url.pathname==="/api/admin/logout"&&request.method==="POST")return json({ok:true},200,{"set-cookie":cookie("",0)});
 if(url.pathname==="/api/admin/session"&&request.method==="GET")return env.ADMIN_SESSION_SECRET&&await validSession(request,env.ADMIN_SESSION_SECRET)?json({ok:true,role:"admin"}):json({error:"Unauthorized"},401);
 if(url.pathname.startsWith("/api/admin/store/")||url.pathname.startsWith("/api/store/")||url.pathname.startsWith("/api/orders")){
  const {handleStoreAdmin}=await import("../src/store-admin.js");
  const boundEnv={...env,PROMO_DB:env.CREATIVE_DB};
  const result=await handleStoreAdmin(request,boundEnv,validSession);
  return result||json({error:"Not found"},404);
 }
 return next();
}
