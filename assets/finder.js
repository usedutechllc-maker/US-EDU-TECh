/* US Edu Tech: University & Program Finder
   - Partner programs and intakes: checked against each university's official website (Dec 2026).
   - Other universities: public directory (Hipo university-domains-list, MIT licence), with typical
     intake months for their country. Course offerings for these must be confirmed with the university.
   To add or edit programs, change the PARTNERS list below. */
(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s);};
  var root=$('#finder'); if(!root) return;

  var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var COUNTRY={us:"USA",uk:"United Kingdom",ca:"Canada",au:"Australia",de:"Germany",ie:"Ireland",nz:"New Zealand",fr:"France"};
  /* Typical main intakes by country (month numbers). Individual universities vary. */
  var TYPICAL={us:[8,9,1],uk:[9,1],ca:[9,1,5],au:[2,7],de:[10,4],ie:[9,1],nz:[2,7],fr:[9,1]};
  var LEVELS=["Associate","Bachelor's","Master's","Doctorate","Certificate"];

  /* ---------- Partner universities (official data) ---------- */
  var PARTNERS=[
    {id:"twu",name:"Tennessee Wesleyan University",city:"Athens, Tennessee",c:"us",web:"https://www.tnwesleyan.edu/",logo:"",
     intakes:[8,1],intakeNote:"Fall (August) and Spring (January) semesters",
     execIntakes:[8,10,1,3,5,7],execNote:"Executive format: Fall, Spring and Summer sessions",
     programs:[
      ["Master of Business Administration (MBA)","Master's","Business"],
      ["Executive Master of Business Administration","Master's","Business","exec"],
      ["Executive Master of Science in Business Analytics","Master's","STEM","exec"],
      ["Executive Master of Science in Project Management","Master's","Business","exec"],
      ["Master of Arts in Teaching (MAT)","Master's","Education"],
      ["Master of Science in Education","Master's","Education"],
      ["Master of Science in Nursing","Master's","Health"],
      ["Master of Occupational Therapy","Master's","Health"],
      ["Master of Science in Sport Leadership","Master's","Business"],
      ["Business Administration: Accounting","Bachelor's","Business"],
      ["Business Administration: Digital Marketing","Bachelor's","Business"],
      ["Business Administration: Finance","Bachelor's","Business"],
      ["Business Administration: General Management","Bachelor's","Business"],
      ["Business Administration: Healthcare Management","Bachelor's","Business"],
      ["Business Administration: Human Resource Management","Bachelor's","Business"],
      ["Business Administration: International Business","Bachelor's","Business"],
      ["Business Administration: Marketing","Bachelor's","Business"],
      ["Biology","Bachelor's","STEM"],["Chemistry","Bachelor's","STEM"],["Engineering Science","Bachelor's","STEM"],
      ["Mathematics","Bachelor's","STEM"],["Nursing (BSN)","Bachelor's","Health"],["Public Health","Bachelor's","Health"],
      ["Exercise Science","Bachelor's","Health"],["Dental Hygiene","Bachelor's","Health"],["Psychology","Bachelor's","Social sciences"],
      ["Criminal Justice","Bachelor's","Social sciences"],["Social Work","Bachelor's","Social sciences"],["Sociology","Bachelor's","Social sciences"],
      ["Communication Studies","Bachelor's","Arts & humanities"],["English","Bachelor's","Arts & humanities"],["Creative Writing","Bachelor's","Arts & humanities"],
      ["History","Bachelor's","Arts & humanities"],["Music","Bachelor's","Arts & humanities"],["Fine Arts","Bachelor's","Arts & humanities"],
      ["Elementary Education","Bachelor's","Education"],["Special Education","Bachelor's","Education"],["Sport Management","Bachelor's","Business"]
     ]},
    {id:"wu",name:"Westcliff University",city:"Irvine, California",c:"us",web:"https://www.westcliff.edu/",logo:"assets/logos/westcliff-university.png",
     intakes:[1,3,5,6,8,10],intakeNote:"6 start dates a year: Jan, Mar, May, Jun, Aug, Oct",
     programs:[
      ["Bachelor of Business Administration (BBA)","Bachelor's","Business"],
      ["Bachelor of Science in Information Technology (BSIT)","Bachelor's","STEM"],
      ["Bachelor of Science in Computer Science (BSCS)","Bachelor's","STEM"],
      ["Bachelor of Arts in Education","Bachelor's","Education"],
      ["Master of Business Administration (MBA)","Master's","Business"],
      ["Master of Science in Information Technology (MSIT)","Master's","STEM"],
      ["Master of Science in Computer Science (MSCS)","Master's","STEM"],
      ["Master of Science in Engineering Management (MSEM)","Master's","STEM"],
      ["Master of Arts in TESOL","Master's","Education"],
      ["Doctor of Business Administration (DBA)","Doctorate","Business"],
      ["Doctor of Education (EdD)","Doctorate","Education"]
     ]},
    {id:"iau",name:"International American University",city:"Los Angeles, California",c:"us",web:"https://iaula.edu/",logo:"",
     intakes:[1,3,5,7,9,11],intakeNote:"6 enrollment intakes a year (every two months)",
     programs:[
      ["Associate of Information Technology (AIT)","Associate","STEM"],
      ["Bachelor of Business Administration (BBA)","Bachelor's","Business"],
      ["Bachelor of Information Technology (BIT)","Bachelor's","STEM"],
      ["Master of Business Administration (MBA)","Master's","Business"],
      ["MBA in Business Analytics (MBA-BAn)","Master's","Business"],
      ["MBA in Management Information Systems (MBA-MIS)","Master's","Business"],
      ["Executive Master of Business Administration (EMBA)","Master's","Business"],
      ["Doctor of Business Administration (DBA)","Doctorate","Business"],
      ["Doctor of Management (DM)","Doctorate","Business"]
     ]},
    {id:"bau",name:"Bay Atlantic University",city:"Washington, D.C.",c:"us",web:"https://bau.edu/",logo:"",
     intakes:[8,1,5],intakeNote:"Fall (August), Spring (January), Summer (May)",
     programs:[
      ["BA in Business Administration and Management","Bachelor's","Business"],
      ["BA in Economics and Finance","Bachelor's","Business"],
      ["BA in Political Science and International Relations","Bachelor's","Social sciences"],
      ["BS in Information Technology","Bachelor's","STEM"],
      ["BS in Software Engineering","Bachelor's","STEM"],
      ["Master of Business Administration (MBA)","Master's","Business"],
      ["MS in Big Data Analytics","Master's","STEM"],
      ["MS in Data Science and Public Policy","Master's","STEM"],
      ["MS in Cyber Security","Master's","STEM"],
      ["MS in Artificial Intelligence Engineering","Master's","STEM"],
      ["MS in Cloud Computing Engineering","Master's","STEM"],
      ["MS in Software Engineering","Master's","STEM"],
      ["Dual Degree: MBA and MS in Big Data Analytics","Master's","STEM"]
     ]},
    {id:"mu",name:"Monroe University",city:"New York, New York",c:"us",web:"https://www.monroeu.edu/",logo:"assets/logos/monroe-university.png",
     intakes:[9,1,4],intakeNote:"Fall (September), Winter (January), Spring (April)",
     programs:[
      ["MBA in Business Management","Master's","Business"],
      ["MBA in Business Management, Analytics, and Information Technology (STEM)","Master's","STEM"],
      ["MS in Computer Science","Master's","STEM"],
      ["MS in Data Science","Master's","STEM"],
      ["MS in Accounting","Master's","Business"],
      ["MS in Health Care Administration","Master's","Health"],
      ["MPH in Biostatistics and Epidemiology","Master's","Health"],
      ["Master of Public Administration (MPA)","Master's","Social sciences"],
      ["MS in Criminal Justice","Master's","Social sciences"],
      ["MS in Forensic Psychology","Master's","Social sciences"],
      ["MS in Executive Leadership in Hospitality Management","Master's","Business"],
      ["MAT in Childhood Urban Education / Special Education","Master's","Education"],
      ["MS in Bilingual Education","Master's","Education"],
      ["BBA in Accounting","Bachelor's","Business"],["BBA in Business Management","Bachelor's","Business"],
      ["BBA in General Business","Bachelor's","Business"],["BBA in Health Services Administration","Bachelor's","Health"],
      ["BBA in Hospitality Management","Bachelor's","Business"],["BBA in Sports Management","Bachelor's","Business"],
      ["BS in Computer Information Systems","Bachelor's","STEM"],["BS in Computer Networks and Cybersecurity","Bachelor's","STEM"],
      ["BS in Criminal Justice","Bachelor's","Social sciences"],["BS in Human Services","Bachelor's","Social sciences"],
      ["BS in Nursing","Bachelor's","Health"],["BS in Public Health","Bachelor's","Health"],
      ["BS in Professional Studies","Bachelor's","Business"],["BS in Childhood Education","Bachelor's","Education"],
      ["BS in Early Childhood Education","Bachelor's","Education"],
      ["AAS in Accounting","Associate","Business"],["AAS in Business Administration","Associate","Business"],
      ["AS in Computer Information Systems","Associate","STEM"],["AS in Criminal Justice","Associate","Social sciences"]
     ]}
  ];
  var PROGRAMS=[];
  PARTNERS.forEach(function(u){u.programs.forEach(function(p){
    var ex=p[3]==="exec";
    PROGRAMS.push({t:p[0],lv:p[1],f:p[2],u:u,intakes:ex?u.execIntakes:u.intakes,note:ex?u.execNote:u.intakeNote});
  });});

  /* Synonyms so common searches find the right programs */
  var SYN={"cs":"computer science","it":"information technology","ai":"artificial intelligence","mba":"business administration mba",
    "ds":"data science","cyber":"cyber security cybersecurity","nurse":"nursing","bba":"business administration bba",
    "data":"data analytics big data data science","analytics":"analytics data","software":"software computer","management":"management mba",
    "health":"health nursing public health","teaching":"teaching education tesol","education":"education teaching","phd":"doctor doctorate",
    "doctorate":"doctor doctorate","finance":"finance economics accounting","accounting":"accounting","law":"criminal justice"};

  /* ---------- UI elements ---------- */
  var qI=$('#fq'),cI=$('#fcountry'),uI=$('#funi'),mI=$('#fintake'),lI=$('#flevel'),form=$('#finderForm');
  var outP=$('#resPartners'),outU=$('#resUnis'),sum=$('#resSummary'),more=$('#moreUnis'),dl=$('#uniList');
  var UNIS=[],shown=30,lastUnis=[];

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");}
  function terms(q){
    q=norm(q).trim(); if(!q) return [];
    return q.split(/\s+/).map(function(w){return {w:w,alt:(SYN[w]||"").split(" ").filter(Boolean)};});
  }
  function matchText(text,ts){
    var t=norm(text);
    return ts.every(function(x){return t.indexOf(x.w)>-1||x.alt.some(function(a){return t.indexOf(a)>-1;});});
  }
  function chips(list,sel){
    return list.slice().sort(function(a,b){return a-b;}).map(function(m){
      return '<span class="ichip'+(sel===m?' on':'')+'">'+M[m-1]+'</span>';}).join('');
  }
  function contactLink(course,uni){
    return 'contact.html?course='+encodeURIComponent(course||'')+'&university='+encodeURIComponent(uni||'');
  }

  /* ---------- Populate filters ---------- */
  Object.keys(COUNTRY).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=COUNTRY[k];cI.appendChild(o);});
  M.forEach(function(m,i){var o=document.createElement('option');o.value=i+1;o.textContent=["January","February","March","April","May","June","July","August","September","October","November","December"][i];mI.appendChild(o);});
  LEVELS.forEach(function(l){var o=document.createElement('option');o.value=l;o.textContent=l;lI.appendChild(o);});

  function fillDatalist(){
    var c=cI.value,names=PARTNERS.filter(function(p){return c==="any"||p.c===c;}).map(function(p){return p.name;});
    UNIS.forEach(function(u){if(c==="any"||u.c===c)names.push(u.n);});
    dl.innerHTML=names.slice(0,4000).map(function(n){return '<option value="'+esc(n)+'">';}).join('');
  }

  /* ---------- Read initial values from the address ---------- */
  try{
    var sp=new URLSearchParams(location.search);
    if(sp.get('q'))qI.value=sp.get('q');
    if(sp.get('country')&&COUNTRY[sp.get('country')])cI.value=sp.get('country');
    if(sp.get('university'))uI.value=sp.get('university');
    if(sp.get('level'))lI.value=sp.get('level');
    if(sp.get('intake'))mI.value=sp.get('intake');
  }catch(e){}
  var h=(location.hash||"").replace("#","");
  if(COUNTRY[h])cI.value=h;

  /* ---------- Search ---------- */
  function run(){
    var ts=terms(qI.value),c=cI.value,un=norm(uI.value).trim(),m=parseInt(mI.value,10)||0,lv=lI.value;

    var progs=PROGRAMS.filter(function(p){
      return (c==="any"||p.u.c===c)&&(!un||norm(p.u.name).indexOf(un)>-1)&&(!m||p.intakes.indexOf(m)>-1)
        &&(lv==="any"||p.lv===lv)&&(!ts.length||matchText(p.t+" "+p.f+" "+p.lv,ts));
    });

    var unis=UNIS.filter(function(u){
      return (c==="any"||u.c===c)&&(!un||norm(u.n).indexOf(un)>-1)&&(!m||TYPICAL[u.c].indexOf(m)>-1);
    });
    /* Course words that are a university name also search the directory */
    if(ts.length&&!un){
      var byName=UNIS.filter(function(u){return (c==="any"||u.c===c)&&matchText(u.n,ts.map(function(x){return {w:x.w,alt:[]};}));});
      if(byName.length) unis=byName.concat(unis.filter(function(u){return byName.indexOf(u)<0;}));
    }
    lastUnis=unis; shown=30;

    /* Partner results */
    if(progs.length){
      outP.innerHTML=progs.map(function(p){
        return '<article class="fr-card">'+
          '<div class="fr-main"><span class="fr-level">'+esc(p.lv)+'</span><span class="fr-field">'+esc(p.f)+'</span>'+
          '<h3>'+esc(p.t)+'</h3>'+
          '<p class="fr-uni"><span class="fr-badge">Official partner</span><b>'+esc(p.u.name)+'</b> · '+esc(p.u.city)+', '+COUNTRY[p.u.c]+'</p></div>'+
          '<div class="fr-side"><p class="fr-label">Intakes</p><div class="ichips">'+chips(p.intakes,m)+'</div><p class="fr-note">'+esc(p.note)+'</p>'+
          '<div class="fr-btns"><a class="btn btn-blue" href="'+contactLink(p.t,p.u.name)+'">Apply with us</a>'+
          '<a class="btn btn-white" href="'+p.u.web+'" target="_blank" rel="noopener">University site</a></div></div></article>';
      }).join('');
    }else{
      outP.innerHTML='<div class="empty"><b style="color:var(--navy)">No partner programs match these filters.</b><br>Try a broader course name, another intake month or a different level. The universities below may still offer it.</div>';
    }
    $('#cntPartners').textContent=progs.length;
    drawUnis(ts);

    var parts=[];
    parts.push(progs.length+" partner program"+(progs.length===1?"":"s"));
    parts.push(unis.length.toLocaleString()+" other universit"+(unis.length===1?"y":"ies"));
    sum.textContent="Found "+parts.join(" and ")+(c!=="any"?" in "+COUNTRY[c]:"")+(m?" with a "+["January","February","March","April","May","June","July","August","September","October","November","December"][m-1]+" intake":"")+".";
    try{
      var u=new URL(location.href);["q","country","university","level","intake"].forEach(function(k){u.searchParams.delete(k);});
      if(qI.value.trim())u.searchParams.set("q",qI.value.trim());
      if(c!=="any")u.searchParams.set("country",c);
      if(uI.value.trim())u.searchParams.set("university",uI.value.trim());
      if(lv!=="any")u.searchParams.set("level",lv);
      if(m)u.searchParams.set("intake",m);
      history.replaceState(null,"",u.pathname+u.search);
    }catch(e){}
  }

  function drawUnis(ts){
    var course=qI.value.trim(),m=parseInt(mI.value,10)||0;
    $('#cntUnis').textContent=lastUnis.length.toLocaleString();
    $('#uniHint').textContent=course?'Typical intakes for each country are shown. Ask us to confirm whether a university offers "'+course+'".':'Typical intakes for each country are shown. Course offerings and exact dates vary by university.';
    if(!lastUnis.length){outU.innerHTML='<div class="empty">No universities match. Try another country, name or intake month.</div>';more.hidden=true;return;}
    outU.innerHTML=lastUnis.slice(0,shown).map(function(u){
      var site=u.w?'<a href="'+esc(u.w)+'" target="_blank" rel="noopener">Website ↗</a>':'';
      return '<article class="fu-card"><h3>'+esc(u.n)+'</h3><p class="fu-loc">'+(u.s?esc(u.s)+', ':'')+COUNTRY[u.c]+'</p>'+
        '<p class="fr-label">Typical intakes</p><div class="ichips">'+chips(TYPICAL[u.c],m)+'</div>'+
        '<div class="fu-links">'+site+'<a href="'+contactLink(course,u.n)+'">Ask a counselor →</a></div></article>';
    }).join('');
    more.hidden=shown>=lastUnis.length;
    more.textContent="Show more universities ("+(lastUnis.length-shown).toLocaleString()+" more)";
  }
  more.addEventListener('click',function(){shown+=30;drawUnis();});

  form.addEventListener('submit',function(e){e.preventDefault();run();var r=$('#results');if(r)r.scrollIntoView({behavior:'smooth',block:'start'});});
  [cI,mI,lI].forEach(function(el){el.addEventListener('change',function(){if(el===cI)fillDatalist();run();});});
  var tmr;[qI,uI].forEach(function(el){el.addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(run,250);});});
  $('#finderReset').addEventListener('click',function(){qI.value="";uI.value="";cI.value="any";mI.value="0";lI.value="any";fillDatalist();run();});
  Array.prototype.forEach.call(document.querySelectorAll('[data-quick]'),function(b){
    b.addEventListener('click',function(){qI.value=b.getAttribute('data-quick');run();});
  });

  /* Partner programs show immediately; the full directory loads in the background */
  run();
  fetch('assets/data/universities.json').then(function(r){return r.json();}).then(function(d){UNIS=d;fillDatalist();run();})
    .catch(function(){$('#uniHint').textContent='The university directory could not load. Partner programs are still shown above.';});
})();
