(function(){
  "use strict";
  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}

  /* Mobile menu */
  var mb=$('#menuBtn'),dr=$('#drawer');
  if(mb&&dr){mb.addEventListener('click',function(){var o=dr.hidden;dr.hidden=!o;mb.setAttribute('aria-expanded',String(o));});}

  /* Program data */
  var I={
    code:'<rect x="12" y="20" width="72" height="48" rx="6" fill="#1b5cff"/><rect x="18" y="26" width="60" height="36" rx="3" fill="#cfe0ff"/><path d="M34 38l-8 6 8 6M62 38l8 6-8 6M52 34l-8 20" stroke="#1b5cff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="34" y="72" width="28" height="6" rx="3" fill="#0b1b3f"/>',
    data:'<rect x="14" y="56" width="14" height="26" rx="3" fill="#16c79a"/><rect x="34" y="40" width="14" height="42" rx="3" fill="#16c79a"/><rect x="54" y="28" width="14" height="54" rx="3" fill="#0e9c78"/><path d="M14 40l20-14 20 8 26-20" stroke="#0b1b3f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="14" r="5" fill="#ffc23d"/>',
    shield:'<path d="M48 12l30 12v20c0 20-14 32-30 38-16-6-30-18-30-38V24Z" fill="#5b52d6"/><rect x="36" y="44" width="24" height="20" rx="4" fill="#fff"/><path d="M40 44v-6a8 8 0 0 1 16 0v6" stroke="#fff" stroke-width="4" fill="none"/>',
    gear:'<circle cx="48" cy="48" r="22" fill="none" stroke="#5b52d6" stroke-width="10" stroke-dasharray="10 7"/><circle cx="48" cy="48" r="12" fill="#5b52d6"/><circle cx="48" cy="48" r="5" fill="#fff"/>',
    net:'<circle cx="48" cy="48" r="10" fill="#1b5cff"/><circle cx="20" cy="22" r="8" fill="#5b8cff"/><circle cx="76" cy="22" r="8" fill="#5b8cff"/><circle cx="20" cy="74" r="8" fill="#5b8cff"/><circle cx="76" cy="74" r="8" fill="#5b8cff"/><path d="M26 28l14 12M70 28 56 40M26 68l14-12M70 68 56 56" stroke="#0b1b3f" stroke-width="3"/>',
    brief:'<rect x="16" y="32" width="64" height="46" rx="8" fill="#e0a20f"/><rect x="36" y="20" width="24" height="14" rx="4" fill="none" stroke="#0b1b3f" stroke-width="4"/><rect x="16" y="48" width="64" height="6" fill="#b37f05"/><rect x="42" y="46" width="12" height="12" rx="3" fill="#fff"/>',
    pie:'<circle cx="48" cy="48" r="32" fill="#ffd77a"/><path d="M48 48V16a32 32 0 0 1 30 42Z" fill="#e0a20f"/><path d="M48 48l30 10a32 32 0 0 1-18 18Z" fill="#ff6b4a"/>',
    cross:'<rect x="18" y="18" width="60" height="60" rx="16" fill="#ff6b4a"/><path d="M48 32v32M32 48h32" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
    hosp:'<rect x="18" y="30" width="60" height="50" rx="4" fill="#ff8a6c"/><path d="M14 32 48 14 82 32" fill="#ff6b4a"/><path d="M48 40v18M39 49h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="40" y="64" width="16" height="16" fill="#fff"/>',
    cap:'<path d="M48 14 82 32 48 50 14 32Z" fill="#1b5cff"/><path d="M28 40v18c0 4 9 10 20 10s20-6 20-10V40" fill="#5b8cff"/><path d="M80 32v22" stroke="#ffc23d" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="58" r="5" fill="#ffc23d"/>',
    bars:'<path d="M14 76h68" stroke="#0b1b3f" stroke-width="4" stroke-linecap="round"/><rect x="20" y="50" width="12" height="26" fill="#e0a20f"/><rect x="42" y="38" width="12" height="38" fill="#e0a20f"/><rect x="64" y="22" width="12" height="54" fill="#e0a20f"/><path d="M18 40 40 24l16 8 22-18" stroke="#ff6b4a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    heart:'<path d="M48 80S16 60 16 38a16 16 0 0 1 32-6 16 16 0 0 1 32 6c0 22-32 42-32 42Z" fill="#16c79a"/><path d="M30 46h10l5-10 8 20 5-10h10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    bridge:'<path d="M10 70h76" stroke="#0b1b3f" stroke-width="5" stroke-linecap="round"/><path d="M22 70V26M74 70V26" stroke="#1b5cff" stroke-width="7"/><path d="M22 30Q48 64 74 30" stroke="#1b5cff" stroke-width="4" fill="none"/><path d="M34 70V52M48 70V58M62 70V52" stroke="#5b8cff" stroke-width="3"/>'
  };
  var P=[
    {t:"MS in Computer Science",c:["us","uk","ca","au","de","ie","nz","fr"],f:"stem",lv:"grad",d:"AI, software engineering, systems and cloud computing tracks.",dur:"1–2 yrs",tag:"In demand",bg:"#dfe9ff",ic:"code"},
    {t:"MS in Data Science & Analytics",c:["us","uk","ca","au","de","ie","nz","fr"],f:"stem",lv:"grad",d:"Statistics, machine learning, data engineering and visualization.",dur:"1–2 yrs",tag:"In demand",bg:"#e0f8f1",ic:"data"},
    {t:"MS in Cybersecurity",c:["us","uk","ca","au","de","ie","nz"],f:"stem",lv:"grad",d:"Network defense, digital forensics and security governance.",dur:"1–2 yrs",tag:"In demand",bg:"#ece9ff",ic:"shield"},
    {t:"MS in Information Systems",c:["us","uk","ca","au","de","ie","nz","fr"],f:"stem",lv:"grad",d:"Enterprise systems, cloud platforms and IT project management.",dur:"1–2 yrs",tag:"In demand",bg:"#dfe9ff",ic:"net"},
    {t:"MS in Engineering Management",c:["us","uk","ca","au","de","ie","nz","fr"],f:"stem",lv:"grad",d:"Technical leadership for engineers moving into management.",dur:"1–2 yrs",tag:"In demand",bg:"#ece9ff",ic:"gear"},
    {t:"MBA",c:["us","uk","ca","au","de","ie","nz","fr"],f:"biz",lv:"grad",d:"General management with concentrations in finance, marketing or analytics.",dur:"1–2 yrs",tag:"Popular",bg:"#fff3d6",ic:"brief"},
    {t:"MS in Business Analytics",c:["us","uk","ca","au","de","ie","nz","fr"],f:"biz",lv:"grad",d:"Data-driven decision making for business and operations roles.",dur:"1–2 yrs",tag:"Data skills",bg:"#fff3d6",ic:"pie"},
    {t:"Master of Public Health",c:["us","uk","ca","au","ie","nz","fr"],f:"health",lv:"grad",d:"Epidemiology, global health, health policy and community health.",dur:"1–2 yrs",tag:"High demand",bg:"#ffe7e1",ic:"cross"},
    {t:"Master of Health Administration",c:["us","uk","ca","au","ie","nz"],f:"health",lv:"grad",d:"Leadership and operations for hospitals and health systems.",dur:"1–2 yrs",tag:"Growing field",bg:"#ffe7e1",ic:"hosp"},
    {t:"Bachelor's in Computer Science",c:["us","uk","ca","au","ie","nz"],f:"stem",lv:"ug",d:"Programming, algorithms, systems and software development.",dur:"3–4 yrs",tag:"In demand",bg:"#dfe9ff",ic:"cap"},
    {t:"Bachelor's in Engineering",c:["us","uk","ca","au","de","ie","nz"],f:"stem",lv:"ug",d:"Mechanical, civil, electrical and industrial engineering majors.",dur:"3–4 yrs",tag:"In demand",bg:"#e0f8f1",ic:"bridge"},
    {t:"Bachelor's in Business (BBA)",c:["us","uk","ca","au","ie","nz","fr"],f:"biz",lv:"ug",d:"Finance, marketing, management and hospitality majors.",dur:"3–4 yrs",tag:"Versatile",bg:"#fff3d6",ic:"bars"},
    {t:"Nursing & Health Sciences",c:["us","uk","ca","au","ie","nz"],f:"health",lv:"ug",d:"Pathways into nursing, biology and health careers.",dur:"3–4 yrs",tag:"Growing field",bg:"#e0f8f1",ic:"heart"},
    {t:"Certificate & Pathway Programs",c:["us","uk","ca","au","de","ie","nz","fr"],f:"biz",lv:"cert",d:"Short programs and university pathways to build skills or English level.",dur:"6–12 mos",tag:"Flexible",bg:"#dfe9ff",ic:"cap"}
  ];
  var LV={grad:"Master's",ug:"Bachelor's",cert:"Certificate"};
  var CN={us:"USA",uk:"UK",ca:"Canada",au:"Australia",de:"Germany",ie:"Ireland",nz:"New Zealand",fr:"France"};
  function card(p){
    return '<article class="prog"><div class="prog-art" style="background:'+p.bg+'"><span class="badge">'+p.tag+'</span><svg viewBox="0 0 96 96" aria-hidden="true">'+I[p.ic]+'</svg></div><div class="prog-body"><h3>'+p.t+'</h3><p>'+p.d+'</p><div class="prog-meta"><span>Duration <b>'+p.dur+'</b></span><span>Level <b>'+LV[p.lv]+'</b></span></div><p style="font-size:12.5px;margin-top:6px">'+(p.c.length===8?'Available in all 8 destinations':p.c.map(function(x){return CN[x];}).join(' · '))+'</p></div></article>';
  }

  /* Home featured programs with tabs */
  var fg=$('#featuredProgs');
  if(fg){
    var drawF=function(f){var list=P.filter(function(p){return f==='all'||p.f===f;}).slice(0,4);fg.innerHTML=list.map(card).join('');};
    drawF('all');
    $$('#featTabs .tab').forEach(function(t){t.addEventListener('click',function(){$$('#featTabs .tab').forEach(function(x){x.setAttribute('aria-pressed','false');});t.setAttribute('aria-pressed','true');drawF(t.dataset.f);});});
  }

  /* Home search -> programs page (finder) */
  var hs=$('#homeSearch');
  if(hs){hs.addEventListener('submit',function(e){
    e.preventDefault();
    var q=$('#q').value.trim(),d=$('#dest')?$('#dest').value:'any',p=[];
    if(q)p.push('q='+encodeURIComponent(q));
    if(d&&d!=='any')p.push('country='+d);
    location.href='programs.html'+(p.length?'?'+p.join('&'):'')+'#finder';
  });}

  /* Contact form: prefill from the finder */
  try{var cp=new URLSearchParams(location.search),cm=$('#cmsg');
    if(cm&&(cp.get('course')||cp.get('university'))){
      cm.value='I am interested in '+(cp.get('course')?cp.get('course'):'a program')+(cp.get('university')?' at '+cp.get('university'):'')+'. Please share admission requirements, tuition and the next intake.';
    }}catch(e){}

  /* Destination page programs */
  var dp=$('#destProgs');
  if(dp){var dc=dp.getAttribute('data-dest');dp.innerHTML=P.filter(function(p){return p.c.indexOf(dc)>-1&&p.lv!=='cert';}).slice(0,8).map(card).join('');}

  /* Programs page finder */
  var pg=$('#progGrid');
  if(pg){
    var fs={f:'all'},qi=$('#pq'),ls=$('#plevel'),ss=$('#psort'),ds=$('#pdest');
    var map={stem:'stem',business:'biz',health:'health'};
    (location.hash||'').replace('#','').split('-').forEach(function(t){if(map[t])fs.f=map[t];if(CN[t])ds.value=t;if(t==='ug')ls.value='ug';});
    var draw=function(){
      var q=(qi.value||'').toLowerCase().trim(),lv=ls.value,dv=ds.value;
      var list=P.filter(function(p){return (fs.f==='all'||p.f===fs.f)&&(lv==='any'||p.lv===lv)&&(dv==='any'||p.c.indexOf(dv)>-1)&&(!q||(p.t+' '+p.d).toLowerCase().indexOf(q)>-1);});
      if(ss.value==='az')list=list.slice().sort(function(a,b){return a.t.localeCompare(b.t);});
      $('#pcount').textContent=list.length+(list.length===1?' program area':' program areas')+(dv!=='any'?' in '+CN[dv]:'');
      pg.innerHTML=list.length?list.map(card).join(''):'<div class="empty"><b style="color:var(--navy)">No matching programs yet.</b><br>Try a different keyword, level or destination, or ask a counselor about your field.</div>';
      $$('#progTabs .tab').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.f===fs.f));});
    };
    $$('#progTabs .tab').forEach(function(t){t.addEventListener('click',function(){fs.f=t.dataset.f;draw();});});
    qi.addEventListener('input',draw);ls.addEventListener('change',draw);ss.addEventListener('change',draw);ds.addEventListener('change',draw);
    draw();
  }

  /* F-1 checklist */
  var boxes=$$('#docs input');
  if(boxes.length){
    var KEY='usedutech-visa';
    try{var s=JSON.parse(localStorage.getItem(KEY)||'[]');boxes.forEach(function(b){b.checked=s.indexOf(b.id)>-1;});}catch(e){}
    var msgs=["Start with your passport. It should be valid well beyond your planned stay.","Good start. Next, focus on your admission document and proof of funds.","Over halfway there. Book any visa appointment early, since wait times vary.","Almost done. Review every document once more before your interview.","Your file looks complete. Book a mock interview with our team."];
    var upd=function(){
      var n=boxes.filter(function(b){return b.checked;}).length,t=boxes.length,p=n/t;
      $('#pct').textContent=Math.round(p*100)+'%';
      $('#cnt').textContent=n+' of '+t+' documents ready';
      $('#ringArc').style.strokeDashoffset=(314.16*(1-p)).toFixed(2);
      $('#meterMsg').textContent=msgs[n===t?4:n>=t*.75?3:n>=t/2?2:n>=1?1:0];
      try{localStorage.setItem(KEY,JSON.stringify(boxes.filter(function(b){return b.checked;}).map(function(b){return b.id;})));}catch(e){}
    };
    boxes.forEach(function(b){b.addEventListener('change',upd);});upd();
  }

  /* FAQ filter */
  var ft=$$('#faqTabs .tab');
  if(ft.length){
    var showG=function(g){ft.forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.g===g));});$$('.faq-group').forEach(function(el){el.hidden=!(g==='all'||el.dataset.g===g);});};
    ft.forEach(function(t){t.addEventListener('click',function(){showG(t.dataset.g);});});
  }

  /* Contact role from hash */
  var hr=(location.hash||'').replace('#','');
  if(hr==='agency'&&$('#r2'))$('#r2').checked=true;
  if(hr==='university'&&$('#r3'))$('#r3').checked=true;

  /* Forms */
  $$('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var m=$('.form-msg',f),n=$('[data-name]',f),em=$('[type=email]',f);
      m.hidden=false;
      if(!n.value.trim()||!/^\S+@\S+\.\S+$/.test(em.value.trim())){m.style.color='#e04a28';m.textContent='Please enter your name and a valid email address.';return;}
      m.style.color='#0e9c78';
      m.textContent='Thank you, '+n.value.trim().split(' ')[0]+'. Your request is ready to send. (This preview form is not connected to email yet.)';
    });
  });

  var y=$('#year');if(y)y.textContent=new Date().getFullYear();
})();

/* ===== Resources: photo gallery & campus videos ===== */
(function(){
  "use strict";
  /* Where media lives. On usedutech.org these load directly. If you move the
     files into this site, change to "images/" (relative). */
  var MEDIA_BASE = "https://usedutech.org/images/";
  /* Set this to the folder holding the campus video files to enable playback,
     e.g. "https://usedutech.org/videos/". Leave empty to show the thumbnail. */
  var VIDEO_BASE = "";

  function $(s,r){return (r||document).querySelector(s);}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}

  /* Lightbox */
  var lb=null,items=[],idx=0,lastFocus=null;
  function buildLB(){
    lb=el('div','lb');lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.hidden=true;
    lb.innerHTML='<div class="lb-top"><span id="lbTitle"></span><button class="lb-x" type="button" aria-label="Close">&times;</button></div><div class="lb-stage" id="lbStage"></div><div class="lb-bot"><button type="button" id="lbPrev">&larr; Previous</button><button type="button" id="lbNext">Next &rarr;</button></div>';
    document.body.appendChild(lb);
    $('.lb-x',lb).addEventListener('click',closeLB);
    $('#lbPrev',lb).addEventListener('click',function(){show(idx-1);});
    $('#lbNext',lb).addEventListener('click',function(){show(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.id==='lbStage')closeLB();});
    document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1);});
  }
  function openLB(list,i){if(!lb)buildLB();items=list;lastFocus=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';show(i);$('.lb-x',lb).focus();}
  function closeLB(){lb.hidden=true;document.body.style.overflow='';var v=$('video',lb);if(v)v.pause();$('#lbStage',lb).innerHTML='';if(lastFocus)lastFocus.focus();}
  function show(i){idx=(i+items.length)%items.length;var it=items[idx];$('#lbTitle',lb).textContent=it.title+'  ·  '+(idx+1)+' / '+items.length;var st=$('#lbStage',lb);st.innerHTML='';st.appendChild(it.render());}

  /* Photos */
  var gal=$('#gallery');
  if(gal){
    var skip=[30,44,45,46,103,109,110],nums=[];
    for(var n=1;n<=111;n++)if(skip.indexOf(n)<0)nums.push(n);
    var shown=0,STEP=24,warned=false;
    var list=nums.map(function(n,i){return {title:'Photo '+(i+1),render:function(){
      var img=new Image();img.alt='US Edu Tech event photo '+(i+1);img.src=MEDIA_BASE+'large-images/'+n+'.jpg';
      img.onerror=function(){var p=el('div','lb-ph','<div><b style="font-size:20px">Photo '+(i+1)+'</b><br>Displays when the site is live on usedutech.org</div>');img.replaceWith(p);};
      return img;}};});
    var addMore=function(){
      nums.slice(shown,shown+STEP).forEach(function(n,k){
        var i=shown+k,b=el('button','gal-item');b.type='button';b.setAttribute('aria-label','Open photo '+(i+1));
        var img=new Image();img.loading='lazy';img.alt='';img.src=MEDIA_BASE+'small-images/'+n+'.jpg';
        img.onerror=function(){if(img.dataset.t){b.classList.add('miss');if(!warned){warned=true;var w=$('#galNotice');if(w)w.hidden=false;}}else{img.dataset.t='1';img.src=MEDIA_BASE+'large-images/'+n+'.jpg';}};
        b.appendChild(img);b.appendChild(el('span','ph','Photo '+(i+1)));
        b.addEventListener('click',function(){openLB(list,i);});
        gal.appendChild(b);
      });
      shown=Math.min(nums.length,shown+STEP);
      $('#galCount').textContent='Showing '+shown+' of '+nums.length+' photos';
      $('#galMore').hidden=shown>=nums.length;
    };
    $('#galMore').addEventListener('click',addMore);addMore();
  }

  /* Campus videos */
  var V=[
    ["1.Duke University.mp4.png","Duke University","NC"],["10.Columbus State University.mov.png","Columbus State University","GA"],
    ["11.Emory University.mov.png","Emory University","GA"],["12.University of North Texas.mov.png","University of North Texas","TX"],
    ["13.Georgia Southern University.mov.png","Georgia Southern University","GA"],["14.Houston Clear Lake University.mov.png","University of Houston–Clear Lake","TX"],
    ["15.Kennesaw State University.mov.png","Kennesaw State University","GA"],["16.University of Houston Main Campus.mov.png","University of Houston","TX"],
    ["17.Georgia State University.mov.png","Georgia State University","GA"],["18.New Mexico State University.mov.png","New Mexico State University","NM"],
    ["19.Florida Atlantic University.mov.png","Florida Atlantic University","FL"],["2.Florida International University.mov.png","Florida International University","FL"],
    ["20.Florida Polytechnic University.mov.png","Florida Polytechnic University","FL"],["21.Tenneesse State Universities.mov.png","Tennessee State University","TN"],
    ["22.Texas A&M Prairie View University.mov.png","Prairie View A&M University","TX"],["23.Texas A&M University Corpus Christi.mov.png","Texas A&M University–Corpus Christi","TX"],
    ["24.University of Florida Gainsvilley.mov.png","University of Florida","FL"],["25.University of Marry Hardin Baylor.mov.png","University of Mary Hardin-Baylor","TX"],
    ["26.Louisiana State University..mov.png","Louisiana State University","LA"],["27.Middle Tennesse State University.mov.png","Middle Tennessee State University","TN"],
    ["28.Rice University..mov.png","Rice University","TX"],["29.Southern University..mov.png","Southern University","LA"],
    ["3.Florida A&M University.mp4.mov.png","Florida A&M University","FL"],["30.Texas A&M University Kingsville.mov.png","Texas A&M University–Kingsville","TX"],
    ["31.Texas State Uiversity Sanmarcos.mov.png","Texas State University","TX"],["32.University oif Texas at Austin.mov.png","The University of Texas at Austin","TX"],
    ["33.University Of Alabama Huntsville.mov.png","University of Alabama in Huntsville","AL"],["34.University of Georgia Athens.mov.png","University of Georgia, Athens","GA"],
    ["36.University Of North Florida.mov.png","University of North Florida","FL"],["37.University of South Carolina.mov.png","University of South Carolina","SC"],
    ["38.University Of Tampa..mov.png","University of Tampa","FL"],["39.University of Arlington.mov.png","University of Texas at Arlington","TX"],
    ["4.Lamar University.mp4.mov.png","Lamar University","TX"],["40.University of West Gerogia..mov.png","University of West Georgia","GA"],
    ["41.University of Pan America.mov.png","UT Pan American (now UTRGV)","TX"],["42.University of Texas at Tyler..mov.png","University of Texas at Tyler","TX"],
    ["43.Alabama A&M University..mov.png","Alabama A&M University","AL"],["44. Christian Brother University..mov.png","Christian Brothers University","TN"],
    ["45.Georgia Institute of Technology..mov.png","Georgia Institute of Technology","GA"],["46.Saint Marry's University .mov.png","St. Mary's University",""],
    ["47.University of Central Florida.mov.png","University of Central Florida","FL"],["48.University of Memphis.mov.png","University of Memphis","TN"],
    ["49.University of South Alabama.mov.png","University of South Alabama","AL"],["5.Texas A&M University.mov.png","Texas A&M University","TX"],
    ["50.University of South Florida.mov.png","University of South Florida","FL"],["51.University of Tennessee At Chattanooga.mov.png","University of Tennessee at Chattanooga","TN"],
    ["52.University of Texas at San Antonio.mov.png","University of Texas at San Antonio","TX"],["53.Vanderbuilt University.mov.png","Vanderbilt University","TN"],
    ["6.North Carolina State university.mp4.mov.png","North Carolina State University","NC"],["7.University of  Georgia.mov.png","University of Georgia","GA"],
    ["8.Auburn University.mov.png","Auburn University","AL"],["9.Clemson University.mov.png","Clemson University","SC"]
  ];
  var SN={AL:"Alabama",FL:"Florida",GA:"Georgia",LA:"Louisiana",NC:"North Carolina",NM:"New Mexico",SC:"South Carolina",TN:"Tennessee",TX:"Texas"};
  var PAL=[["#1b5cff","#6a8dff"],["#ff6b4a","#ffb45a"],["#16c79a","#5fdcb9"],["#5b52d6","#8f88f0"],["#e0a20f","#ffd66b"]];
  function initials(n){return n.replace(/^The /,'').split(/[\s–,-]+/).filter(function(w){return /^[A-Z]/.test(w)&&!/^(Of|At|In|Now)$/i.test(w);}).slice(0,3).map(function(w){return w[0];}).join('');}

  var vg=$('#vidGrid');
  if(vg){
    var all=V.map(function(v,i){return {file:v[0],name:v[1],st:v[2],i:i};}).sort(function(a,b){return a.name.localeCompare(b.name);});
    var counts={};all.forEach(function(v){if(v.st)counts[v.st]=(counts[v.st]||0)+1;});
    var sel=$('#vState');
    Object.keys(counts).sort(function(a,b){return SN[a].localeCompare(SN[b]);}).forEach(function(k){var o=el('option');o.value=k;o.textContent=SN[k]+' ('+counts[k]+')';sel.appendChild(o);});
    var thumbURL=function(v){return MEDIA_BASE+'video-thumbnail/'+encodeURIComponent(v.file);};
    var draw=function(){
      var q=$('#vSearch').value.toLowerCase().trim(),s=sel.value;
      var list=all.filter(function(v){return (s==='all'||v.st===s)&&(!q||v.name.toLowerCase().indexOf(q)>-1);});
      $('#vCount').textContent=list.length+(list.length===1?' campus video':' campus videos');
      vg.innerHTML='';
      if(!list.length){vg.appendChild(el('div','empty','<b style="color:var(--navy)">No campuses match.</b><br>Try another name or state.'));return;}
      var lbItems=list.map(function(v){return {title:v.name,render:function(){
        if(VIDEO_BASE){var vd=document.createElement('video');vd.controls=true;vd.playsInline=true;vd.src=VIDEO_BASE+encodeURIComponent(v.file.replace(/\.png$/,''));return vd;}
        var wrap=el('div','lb-ph','<div><b style="font-size:22px">'+v.name+'</b><br>'+(v.st?SN[v.st]:'United States')+'<br><br><a class="btn btn-sun" href="contact.html">Ask about this university</a></div>');
        var img=new Image();img.alt=v.name;img.src=thumbURL(v);img.onload=function(){wrap.style.background='center/cover no-repeat url("'+img.src+'")';};
        return wrap;}};});
      list.forEach(function(v,k){
        var c=PAL[v.i%PAL.length],b=el('button','vid');b.type='button';
        b.innerHTML='<div class="vid-thumb" style="--c1:'+c[0]+';--c2:'+c[1]+'"><span class="ini">'+initials(v.name)+'</span><span class="play"><svg width="16" height="16" viewBox="0 0 24 24" fill="#1b5cff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div><div class="vid-body"><b>'+v.name+'</b><span>'+(v.st?SN[v.st]:'United States')+'</span></div>';
        var img=new Image();img.alt='';img.loading='lazy';img.src=thumbURL(v);
        img.onload=function(){var t=$('.vid-thumb',b);t.insertBefore(img,t.firstChild);};
        b.addEventListener('click',function(){openLB(lbItems,k);});
        vg.appendChild(b);
      });
    };
    $('#vSearch').addEventListener('input',draw);sel.addEventListener('change',draw);draw();
  }

  /* Home campus strip */
  var hs=$('#homeVids');
  if(hs){
    var pick=["Georgia Institute of Technology","Emory University","University of Florida","The University of Texas at Austin","Duke University","Vanderbilt University"];
    V.filter(function(v){return pick.indexOf(v[1])>-1;}).forEach(function(v,i){
      var c=PAL[i%PAL.length],a=el('a','vid');a.href='campus-videos.html';
      a.style.textDecoration='none';
      a.innerHTML='<div class="vid-thumb" style="--c1:'+c[0]+';--c2:'+c[1]+'"><span class="ini">'+initials(v[1])+'</span><span class="play"><svg width="16" height="16" viewBox="0 0 24 24" fill="#1b5cff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div><div class="vid-body"><b>'+v[1]+'</b><span>'+SN[v[2]]+'</span></div>';
      var img=new Image();img.alt='';img.loading='lazy';img.src=MEDIA_BASE+'video-thumbnail/'+encodeURIComponent(v[0]);
      img.onload=function(){var t=$('.vid-thumb',a);t.insertBefore(img,t.firstChild);};
      hs.appendChild(a);
    });
  }
})();
