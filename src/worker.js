// play.reqoo.co memaparkan folder /play/; reqoo.co/play/ kekal pada alamat asal.
export default{async fetch(request,env){
  const url=new URL(request.url);
  if(url.hostname==='play.reqoo.co'&&!/^\/(?:play|apps)(?:\/|$)/.test(url.pathname)){url.pathname=url.pathname==='/'?'/play/':'/play'+url.pathname;return env.ASSETS.fetch(new Request(url,request))}
  return env.ASSETS.fetch(request);
}};
