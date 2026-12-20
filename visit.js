/* 세치의 한여름 · 방문자 기록 (모든 사이트 공용)
   쓰는 법: 페이지의 </body> 바로 위에 한 줄
     <script src="https://midsummer-by-sechi.github.io/visit.js" data-site="값" defer></script>
   '값'은 관리자 페이지 > 사이트 목록에 먼저 추가해 두어야 기록돼요.
   버튼 누름 같은 다른 동작을 따로 세려면 그 자리에서 msVisit('다른값') 을 부르면 돼요.
   하루에 한 기기를 한 번만 세고, 관리자로 로그인한 기기는 세지 않아요. */
(function(){
  var API='https://casrgrsudvyddxxjhron.supabase.co/rest/v1/visits';
  var KEY='sb_publishable_HAeJK5TfpsrhxzCmpkU2XA_HYefYMla';
  function today(){return new Date(Date.now()+9*3600e3).toISOString().slice(0,10)}
  function isAdmin(){try{var raw=localStorage.getItem('sb-casrgrsudvyddxxjhron-auth-token');if(!raw)return false;
    var s=JSON.parse(raw),u=s&&(s.user||(s.currentSession&&s.currentSession.user));return !!(u&&!u.is_anonymous)}catch(e){return false}}
  function visitor(){try{var v=localStorage.getItem('ms-visitor');if(!v){v=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():('v'+Math.random().toString(36).slice(2)+Date.now().toString(36));localStorage.setItem('ms-visitor',v)}return v}catch(e){return null}}
  function send(site){
    site=String(site||'');if(!/^[a-z0-9_]{2,30}$/.test(site))return;
    var k=site+':visit-day',d=today();
    try{if(localStorage.getItem(k)===d)return}catch(e){return}
    if(isAdmin())return;
    var v=visitor();if(!v)return;
    try{fetch(API,{method:'POST',keepalive:true,headers:{'apikey':KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify({site:site,visitor:v})})
      .then(function(r){if(r.ok||r.status===409){try{localStorage.setItem(k,d)}catch(e){}}}).catch(function(){})}catch(e){}
  }
  window.msVisit=send;
  var me=document.currentScript,s=me&&me.getAttribute('data-site');if(s)send(s);
})();
