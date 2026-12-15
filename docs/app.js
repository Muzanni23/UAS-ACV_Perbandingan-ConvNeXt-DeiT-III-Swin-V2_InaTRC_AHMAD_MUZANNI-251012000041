(function(){
"use strict";
var D=window.D, NS="http://www.w3.org/2000/svg";
function $(s,r){return (r||document).querySelector(s)}
function h(tag,at,kids){var e=document.createElement(tag);for(var k in (at||{}))e.setAttribute(k,at[k]);(kids||[]).forEach(function(c){e.append(c)});return e}
function sv(tag,at,kids){var e=document.createElementNS(NS,tag);for(var k in (at||{}))e.setAttribute(k,at[k]);(kids||[]).forEach(function(c){e.append(c)});return e}
function tx(s,at){var e=sv("text",at);e.textContent=s;return e}
function f(x,d){d=d==null?3:d;return (x<0?"−":"")+Math.abs(x).toFixed(d).replace(".",",")}
function pct(x,d){return f(x*100,d==null?0:d)+"%"}
var tip=h("div",{class:"tip",role:"status"});document.body.append(tip);
function showTip(html,e){tip.innerHTML=html;tip.style.opacity=1;moveTip(e)}
function moveTip(e){var x=e.clientX+16,y=e.clientY+16,w=tip.offsetWidth,hh=tip.offsetHeight;if(x+w>innerWidth-8)x=e.clientX-w-16;if(y+hh>innerHeight-8)y=e.clientY-hh-16;tip.style.left=x+"px";tip.style.top=y+"px"}
function hideTip(){tip.style.opacity=0}
function hover(el,html){el.addEventListener("pointerenter",function(e){showTip(typeof html==="function"?html():html,e)});el.addEventListener("pointermove",moveTip);el.addEventListener("pointerleave",hideTip);el.addEventListener("focus",function(){var r=el.getBoundingClientRect();showTip(typeof html==="function"?html():html,{clientX:r.left+r.width/2,clientY:r.top})});el.addEventListener("blur",hideTip)}
function seg(host,opts,val,cb){var box=h("div",{class:"seg",role:"group"});opts.forEach(function(o){var b=h("button",{type:"button","aria-pressed":o[0]===val},[o[1]]);b.onclick=function(){[].forEach.call(box.children,function(c){c.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");cb(o[0])};box.append(b)});host.append(box);return box}
function mcolor(name){var m=D.models[name.replace(" (berbobot)","")];return m?m.c:"#667180"}
function axisV(g,xs,y0,y1,fmt){xs.forEach(function(v){g.append(sv("line",{x1:v[0],x2:v[0],y1:y0,y2:y1,stroke:"#E3E7EC"}));g.append(tx(fmt(v[1]),{x:v[0],y:y1+22,"text-anchor":"middle",class:"t"}))})}
var CLS=["G1","G2","G3","G4","G5"];
function clsBars(cls){var s='<div class="bars">';cls.forEach(function(v,i){s+="<span>"+CLS[i]+"</span><i style='width:"+Math.round(v*100)+"%'></i>"});return s+"</div>"}

/* ---------- 1. Forest plot macro-F1 ---------- */
function forest(){
  var host=$("#c-forest"),st={p:"blok"};
  var ctl=h("div",{class:"ctl"},[h("span",{},["Protokol evaluasi:"])]);host.append(ctl);
  var wrap=h("div");host.append(wrap);
  seg(ctl,[["blok","Split blok (utama)"],["resmi","Split resmi (pembanding)"]],"blok",function(v){st.p=v;draw()});
  function draw(){
    var P=D.proto[st.p],rows=P.rows,W=1000,L=310,R=930,rh=64,T=34,H=T+rows.length*rh+64,x0=.2,x1=.9;
    function X(v){return L+(v-x0)/(x1-x0)*(R-L)}
    var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Macro-F1 uji dengan interval kepercayaan 95 persen untuk "+P.nama});
    var g=sv("g");s.append(g);
    var ticks=[];for(var v=.2;v<=.901;v+=.1)ticks.push([X(v),v]);axisV(g,ticks,T-8,H-44,function(v){return f(v,1)});
    var mod=rows.filter(function(r){return !r.rf&&!r.base}),lo=Math.max.apply(null,mod.map(function(r){return r.lo})),hi=Math.min.apply(null,mod.map(function(r){return r.hi}));
    g.append(sv("rect",{x:X(lo),y:T-8,width:X(hi)-X(lo),height:rows.length*rh-4,fill:"#234E8C","fill-opacity":.07}));
    g.append(tx("CI ketiga model saling menutupi",{x:X(lo)-8,y:T+4,"text-anchor":"end",class:"t"}));
    rows.forEach(function(r,i){
      var y=T+i*rh+rh/2+6,col=r.rf?"#667180":mcolor(r.m);
      var grp=sv("g",{tabindex:0,style:"outline:none"});
      grp.append(sv("rect",{x:0,y:y-rh/2,width:W,height:rh-4,fill:"transparent"}));
      grp.append(tx(r.m,{x:0,y:y+5,class:"tb"}));
      grp.append(sv("line",{x1:X(r.lo),x2:X(r.hi),y1:y,y2:y,stroke:col,"stroke-width":3}));
      grp.append(sv("line",{x1:X(r.lo),x2:X(r.lo),y1:y-8,y2:y+8,stroke:col,"stroke-width":2}));
      grp.append(sv("line",{x1:X(r.hi),x2:X(r.hi),y1:y-8,y2:y+8,stroke:col,"stroke-width":2}));
      grp.append(sv("circle",{cx:X(r.f1),cy:y,r:8,fill:r.base?"#fff":col,stroke:col,"stroke-width":3}));
      grp.append(tx(f(r.f1),{x:X(r.hi)+14,y:y+6,class:"n","font-size":20}));
      hover(grp,function(){return "<b>"+r.m+"</b><br>macro-F1 "+f(r.f1)+"<br>CI 95% ["+f(r.lo)+" ; "+f(r.hi)+"]"+(r.sd!=null?"<br>simpangan baku antar seed "+f(r.sd):"")+(r.acc?"<br>akurasi "+f(r.acc):"")+"<br>F1 per golongan"+clsBars(r.cls)});
      s.append(grp);
    });
    s.append(tx("macro-F1 uji (titik = rata-rata seed; garis = CI 95% cluster bootstrap)",{x:L,y:H-4,class:"t"}));
    wrap.replaceChildren(s);
    $("#c-forest-note").innerHTML="<span class='num'>+"+f(P.bestVsBase.d)+"</span><div><b>Terhadap baseline Random Forest</b><p>CI 95% "+f(P.bestVsBase.lo)+" ; "+f(P.bestVsBase.hi)+". Model belajar lebih dari sekadar ukuran kotak.</p></div><div><b>Jumlah crop uji</b><p>"+Object.keys(P.nTest).map(function(k){return k+" = "+P.nTest[k].toLocaleString("id-ID")}).join(" · ")+". Jumlah klaster bootstrap: "+P.clusters+".</p></div>";
    draw2();
  }
  function draw2(){
    var P=D.proto[st.p],d=P.diff,W=1000,L=310,R=930,rh=58,T=34,H=T+d.length*rh+64,x0=-.08,x1=.08;
    function X(v){return L+(v-x0)/(x1-x0)*(R-L)}
    var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Selisih macro-F1 berpasangan antar model"});
    var g=sv("g");s.append(g);var t=[];[-.08,-.04,0,.04,.08].forEach(function(v){t.push([X(v),v])});axisV(g,t,T-8,H-44,function(v){return (v>0?"+":"")+f(v,2)});
    g.append(sv("line",{x1:X(0),x2:X(0),y1:T-8,y2:H-44,stroke:"#1A2230","stroke-width":1.5}));
    d.forEach(function(r,i){var y=T+i*rh+rh/2+4,grp=sv("g",{tabindex:0,style:"outline:none"});
      grp.append(sv("rect",{x:0,y:y-rh/2,width:W,height:rh-4,fill:"transparent"}));
      grp.append(tx(r.a+" − "+r.b,{x:0,y:y+5,class:"tb"}));
      grp.append(sv("line",{x1:X(r.lo),x2:X(r.hi),y1:y,y2:y,stroke:"#234E8C","stroke-width":3}));
      grp.append(sv("circle",{cx:X(r.d),cy:y,r:7,fill:"#234E8C"}));
      grp.append(tx((r.d>0?"+":"")+f(r.d),{x:X(r.hi)+14,y:y+6,class:"n","font-size":18}));
      hover(grp,"<b>"+r.a+" − "+r.b+"</b><br>selisih "+(r.d>0?"+":"")+f(r.d)+"<br>CI 95% ["+f(r.lo)+" ; "+f(r.hi)+"]<br>CI memuat 0: tidak dapat dibedakan");
      s.append(grp)});
    s.append(tx("selisih macro-F1 (A − B); garis tegak = 0; semua CI memuat 0",{x:L,y:H-6,class:"t"}));
    $("#c-diff").replaceChildren(s);
  }
  draw();
}

/* ---------- 2. Biaya vs akurasi ---------- */
function cost(){
  var host=$("#c-cost"),W=1000,H=420,L=90,R=940,T=30,B=70,x0=.5,x1=4.3,y0=.775,y1=.815;
  function X(v){return L+(v-x0)/(x1-x0)*(R-L)} function Y(v){return H-B-(v-y0)/(y1-y0)*(H-B-T)}
  var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Macro-F1 uji terhadap latensi inferensi"});
  var g=sv("g");s.append(g);
  [1,2,3,4].forEach(function(v){g.append(sv("line",{x1:X(v),x2:X(v),y1:T,y2:H-B,stroke:"#E3E7EC"}));g.append(tx(v+" ms",{x:X(v),y:H-B+24,"text-anchor":"middle",class:"t"}))});
  [.78,.79,.80,.81].forEach(function(v){g.append(sv("line",{x1:L,x2:R,y1:Y(v),y2:Y(v),stroke:"#E3E7EC"}));g.append(tx(f(v,2),{x:L-12,y:Y(v)+5,"text-anchor":"end",class:"t"}))});
  g.append(tx("latensi inferensi per gambar (batch 64, Tesla T4, fp16, hanya model)",{x:(L+R)/2,y:H-16,"text-anchor":"middle",class:"t"}));
  g.append(tx("macro-F1 uji, split blok",{x:20,y:T-10,class:"t"}));
  var rows=D.proto.blok.rows.filter(function(r){return !r.rf&&!r.base});
  rows.forEach(function(r){var m=D.models[r.m],cx=X(m.lat),cy=Y(r.f1),rad=Math.sqrt(m.params)*3.6,gp=sv("g",{tabindex:0,style:"outline:none"});
    gp.append(sv("circle",{cx:cx,cy:cy,r:rad,fill:m.c,"fill-opacity":.18,stroke:m.c,"stroke-width":2.5}));
    gp.append(sv("circle",{cx:cx,cy:cy,r:3,fill:m.c}));
    gp.append(tx(r.m,{x:cx+rad+10,y:cy-2,class:"tb"}));gp.append(tx(f(r.f1)+" · "+f(m.params,1)+" juta parameter",{x:cx+rad+10,y:cy+19,class:"t"}));
    hover(gp,"<b>"+r.m+"</b><br>macro-F1 "+f(r.f1)+" (CI "+f(r.lo)+" ; "+f(r.hi)+")<br>latensi "+f(m.lat,2)+" ms/gambar<br>pelatihan "+f(m.menit,1)+" menit/run<br>input "+m.px+" px · "+m.params+" juta parameter");
    s.append(gp)});
  g.append(tx("ukuran lingkaran = jumlah parameter",{x:R,y:T,"text-anchor":"end",class:"t"}));
  host.append(s);
}

/* ---------- 3. Confusion matrix ---------- */
function cmat(){
  var host=$("#c-cm"),st={k:"biasa",mode:"pct"};
  var ctl=h("div",{class:"ctl"},[h("span",{},["Model:"])]);host.append(ctl);
  seg(ctl,[["biasa","ConvNeXt-T, loss biasa"],["berbobot","ConvNeXt-T, berbobot"]],"biasa",function(v){st.k=v;draw()});
  ctl.append(h("span",{},["Tampilan:"]));
  seg(ctl,[["pct","Persen per baris"],["n","Jumlah crop"]],"pct",function(v){st.mode=v;draw()});
  var wrap=h("div");host.append(wrap);
  function draw(){
    var M=D.cm[st.k],S=88,L=120,T=70,W=L+5*S+20,H=T+5*S+40;
    var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",style:"max-width:640px",role:"img","aria-label":"Matriks konfusi"});
    s.append(tx("prediksi",{x:L+2.5*S,y:18,"text-anchor":"middle",class:"t"}));
    s.append(tx("sebenarnya",{x:14,y:T+2.5*S,"text-anchor":"middle",class:"t",transform:"rotate(-90 14 "+(T+2.5*S)+")"}));
    for(var j=0;j<5;j++)s.append(tx(CLS[j],{x:L+j*S+S/2,y:T-12,"text-anchor":"middle",class:"tb"}));
    M.forEach(function(row,i){var tot=row.reduce(function(a,b){return a+b},0);s.append(tx(CLS[i],{x:L-14,y:T+i*S+S/2+5,"text-anchor":"end",class:"tb"}));
      row.forEach(function(v,j){var fr=v/tot,diag=i===j,a=diag?.12+.88*fr:Math.min(.08+1.7*fr,1),bg=diag?"rgba(35,78,140,"+a.toFixed(2)+")":"rgba(179,54,47,"+a.toFixed(2)+")",fg=a>.5?"#fff":"#1A2230";
        var gp=sv("g",{tabindex:0,style:"outline:none"});
        gp.append(sv("rect",{x:L+j*S+1,y:T+i*S+1,width:S-2,height:S-2,fill:bg}));
        if(st.k==="biasa"&&i===2&&j===1)gp.append(sv("rect",{x:L+j*S+3,y:T+i*S+3,width:S-6,height:S-6,fill:"none",stroke:"#1A2230","stroke-width":3}));
        gp.append(tx(st.mode==="pct"?String(Math.round(fr*100)):v.toLocaleString("id-ID"),{x:L+j*S+S/2,y:T+i*S+S/2+8,"text-anchor":"middle",class:"n","font-size":st.mode==="pct"?24:20,fill:fg,style:"fill:"+fg}));
        hover(gp,"<b>"+CLS[i]+" → "+CLS[j]+"</b><br>"+v.toLocaleString("id-ID")+" dari "+tot.toLocaleString("id-ID")+" crop "+CLS[i]+" ("+f(fr*100,1)+"%)");
        s.append(gp)})});
    wrap.replaceChildren(s);
    var c=D.cm[st.k];var g32=c[2][1]/c[2].reduce(function(a,b){return a+b},0),g43=c[3][2]/c[3].reduce(function(a,b){return a+b},0);
    $("#c-cm-note").innerHTML="<span class='num'>"+Math.round(g32*100)+"%</span><p>truk G3 diprediksi sebagai G2 ("+c[2][1]+" dari "+c[2].reduce(function(a,b){return a+b},0)+" crop, jumlah tiga seed).</p><div class='row'><b>"+Math.round(g43*100)+"% G4 → G3</b><p>Kesalahan terbesar ada di antara golongan truk yang bertetangga, karena jumlah gandar sering tidak terlihat pada crop kecil.</p></div>"+(st.k==="berbobot"?"<div class='row'><b>Dengan pembobotan</b><p>Recall G4 dan G3 naik, tetapi kesalahan G2 → G3 naik dari 106 menjadi 246 kasus.</p></div>":"");
  }
  draw();
}

/* ---------- 4. Recall vs ukuran crop ---------- */
function recall(){
  var host=$("#c-recall"),st={c:"G3"};
  var ctl=h("div",{class:"ctl"},[h("span",{},["Golongan:"])]);host.append(ctl);
  seg(ctl,[["G2","G2"],["G3","G3"],["G4","G4"],["G5","G5"]],"G3",function(v){st.c=v;draw()});
  var wrap=h("div");host.append(wrap);
  function draw(){
    var R0=D.recall[st.c],W=1000,H=400,L=80,R=900,T=26,B=84;
    function X(i){return L+(i+.5)*(R-L)/4} function Y(v){return H-B-v*(H-B-T)}
    var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Recall golongan "+st.c+" menurut ukuran crop"});
    [0,.25,.5,.75,1].forEach(function(v){s.append(sv("line",{x1:L,x2:R,y1:Y(v),y2:Y(v),stroke:"#E3E7EC"}));s.append(tx(f(v,2),{x:L-12,y:Y(v)+5,"text-anchor":"end",class:"t"}))});
    D.bins.forEach(function(b,i){s.append(tx(b,{x:X(i),y:H-B+26,"text-anchor":"middle",class:"tb"}));s.append(tx("n = "+R0.n[i],{x:X(i),y:H-B+48,"text-anchor":"middle",class:"t"}))});
    s.append(tx("sisi pendek crop (piksel); n = jumlah crop uji; titik hanya jika n ≥ 10",{x:(L+R)/2,y:H-8,"text-anchor":"middle",class:"t"}));
    Object.keys(D.models).forEach(function(m){var v=R0[m],col=D.models[m].c,pts=[];
      v.forEach(function(y,i){if(y!=null)pts.push([X(i),Y(y),y,i])});
      if(pts.length>1)s.append(sv("polyline",{points:pts.map(function(p){return p[0]+","+p[1]}).join(" "),fill:"none",stroke:col,"stroke-width":3}));
      pts.forEach(function(p){var c=sv("circle",{cx:p[0],cy:p[1],r:7,fill:col,tabindex:0,style:"outline:none"});hover(c,"<b>"+m+"</b> · "+st.c+"<br>ukuran "+D.bins[p[3]]+"<br>recall "+f(p[2])+" (n = "+R0.n[p[3]]+")");s.append(c)})});
    var lx=L+10;Object.keys(D.models).forEach(function(m){s.append(sv("rect",{x:lx,y:T-14,width:14,height:4,fill:D.models[m].c}));s.append(tx(m,{x:lx+22,y:T-8,class:"t"}));lx+=150});
    wrap.replaceChildren(s);
    var note={G2:"Crop terkecil (<16 px) sulit: recall G2 hanya 0,52 sampai 0,69, tetapi hanya 16 crop.",G3:"Recall G3 naik hampir dua kali lipat dari 16–31 px ke ≥64 px, untuk ketiga model. Konsisten dengan resolusi sebagai pembatas, tetapi belum membuktikannya.",G4:"Hanya rentang ≥64 px yang punya cukup crop (n = 27). Tidak ditafsirkan per rentang.",G5:"Hanya dua rentang dengan n ≥ 10; interval lebar karena golongan ini langka."}[st.c];
    $("#c-recall-note").textContent=note;
  }
  draw();
}

/* ---------- 5. Kelas dan pembobotan ---------- */
function kelas(){
  var host=$("#c-kelas"),W=1000,rh=60,T=20,H=T+5*rh+40,L=360,R=900;
  var s=sv("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Distribusi kendaraan per golongan"});
  var mx=D.kelas.n[0];
  D.kelas.label.forEach(function(l,i){var y=T+i*rh+rh/2+4,w=(D.kelas.n[i]/mx)*(R-L),col=i>=3?"#234E8C":"#9AA5B5",gp=sv("g",{tabindex:0,style:"outline:none"});
    gp.append(tx(l,{x:0,y:y+5,class:"tb"}));gp.append(tx(D.kelas.ket[i],{x:44,y:y+5,class:"t"}));
    gp.append(sv("rect",{x:L,y:y-16,width:Math.max(w,3),height:32,fill:col}));
    gp.append(tx(f(D.kelas.pct[i],2)+"%",{x:L+Math.max(w,3)+12,y:y+7,class:"n","font-size":20}));
    hover(gp,"<b>"+l+" — "+D.kelas.ket[i]+"</b><br>"+D.kelas.n[i].toLocaleString("id-ID")+" kendaraan ("+f(D.kelas.pct[i],2)+"%)<br>median sisi pendek crop "+f(D.kelas.median[i],D.kelas.median[i]%1?1:0)+" px<br>bobot kelas "+f(D.kelas.bobot[i],2));
    s.append(gp)});
  host.append(s);
  // dumbbell
  var b=$("#c-bobot"),W2=1000,rh2=58,H2=T+5*rh2+54,L2=200,R2=900,x0=.5,x1=1;function X(v){return L2+(v-x0)/(x1-x0)*(R2-L2)}
  var s2=sv("svg",{viewBox:"0 0 "+W2+" "+H2,class:"chart",role:"img","aria-label":"F1 per golongan dengan dan tanpa pembobotan kelas"}),a=D.proto.blok.rows[1].cls,w=D.proto.blok.rows[3].cls;
  [.5,.6,.7,.8,.9,1].forEach(function(v){s2.append(sv("line",{x1:X(v),x2:X(v),y1:T-6,y2:H2-44,stroke:"#E3E7EC"}));s2.append(tx(f(v,1),{x:X(v),y:H2-22,"text-anchor":"middle",class:"t"}))});
  CLS.forEach(function(l,i){var y=T+i*rh2+rh2/2,gp=sv("g",{tabindex:0,style:"outline:none"});
    gp.append(sv("rect",{x:0,y:y-rh2/2,width:W2,height:rh2-4,fill:"transparent"}));
    gp.append(tx(l,{x:0,y:y+5,class:"tb"}));
    gp.append(sv("line",{x1:X(w[i]),x2:X(a[i]),y1:y,y2:y,stroke:"#B3362F","stroke-width":3}));
    gp.append(sv("circle",{cx:X(a[i]),cy:y,r:8,fill:"#234E8C"}));
    gp.append(sv("circle",{cx:X(w[i]),cy:y,r:8,fill:"#fff",stroke:"#B3362F","stroke-width":3}));
    hover(gp,"<b>"+l+"</b> · ConvNeXt-T<br>tanpa bobot F1 "+f(a[i])+"<br>dengan bobot F1 "+f(w[i])+"<br>selisih "+f(w[i]-a[i]));
    s2.append(gp)});
  s2.append(tx("F1 uji per golongan: titik biru = tanpa bobot, lingkaran merah = dengan bobot",{x:L2,y:H2-2,class:"t"}));
  b.append(s2);
}

/* ---------- 6. Tumpukan frame pseudo-3D ---------- */
function stack(){
  var host=$("#c-stack"),cv=h("canvas",{"aria-label":"Ilustrasi tumpukan frame: pada split acak, frame bertetangga jatuh ke bagian berbeda; pada split blok, satu blok utuh berada di satu bagian",role:"img"});
  var ctl=h("div",{class:"ctl"},[h("span",{},["Pembagian data:"])]);host.append(ctl);
  var tgt=0,m=0;seg(ctl,[["0","Split resmi (acak)"],["1","Split blok (utama)"]],"0",function(v){tgt=+v});
  ctl.append(h("span",{style:"color:var(--mut)"},["Seret untuk memutar. Ilustrasi konsep, bukan data aktual."]));
  host.append(cv);
  host.append(h("div",{class:"ctl",style:"margin:10px 0 0"},[
    h("span",{class:"chk"},[h("i",{style:"background:#B9C4D4"}),"latih"]),h("span",{class:"chk"},[h("i",{style:"background:#234E8C"}),"validasi / uji"]),h("span",{class:"chk"},[h("i",{style:"background:#E2E6EC;outline:1px solid #C4CBD5"}),"dibuang (penyangga)"]),h("span",{class:"chk",id:"leg-red"},[h("i",{style:"background:#B3362F;height:4px;margin-top:4px"}),"tetangga beda bagian"])]));
  var N=36,A=[],B=[],r=11,i,n=0;function rnd(){r=(r*1103515245+12345)%2147483648;return r/2147483648}
  for(i=0;i<N;i++)A.push(0);
  while(n<7){var k=2+Math.floor(rnd()*(N-4));if(A[k]===0&&A[k-1]===0&&A[k+1]===0){A[k]=1;n++}}
  [[0,12],[2,2],[1,4],[2,2],[0,10],[2,2],[1,4]].forEach(function(p){for(var j=0;j<p[1];j++)B.push(p[0])});
  var COL=[[185,196,212],[35,78,140],[226,230,236]],th=1.12,ph=.3,drag=null,last=Date.now(),idle=0,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,th:th,ph:ph};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener("pointermove",function(e){if(!drag)return;th=drag.th+(e.clientX-drag.x)*.006;ph=Math.max(.05,Math.min(1.2,drag.ph+(e.clientY-drag.y)*.004))});
  cv.addEventListener("pointerup",function(){drag=null;idle=Date.now()});
  function mix(a,b,t){return "rgb("+Math.round(a[0]+(b[0]-a[0])*t)+","+Math.round(a[1]+(b[1]-a[1])*t)+","+Math.round(a[2]+(b[2]-a[2])*t)+")"}
  function draw(){
    var w=cv.clientWidth||900,hgt=Math.round(w*.27),d=devicePixelRatio||1;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(hgt*d)){cv.width=Math.round(w*d);cv.height=Math.round(hgt*d)}
    var g=cv.getContext("2d");g.setTransform(d*w/900,0,0,d*w/900,0,0);var Wd=900,Hd=hgt*900/w;g.clearRect(0,0,Wd,Hd);
    var now=Date.now();if(!reduce&&!drag&&now-idle>1500){th=1.12+.16*Math.sin(now/2500)}
    m+=(tgt-m)*Math.min(1,(now-last)/260);last=now;
    var HW=52,HH=36,SP=23;
    function P(x,y,z){var x1=x*Math.cos(th)+z*Math.sin(th),z1=-x*Math.sin(th)+z*Math.cos(th),y2=y*Math.cos(ph)-z1*Math.sin(ph),z2=y*Math.sin(ph)+z1*Math.cos(ph),s=950/(950+z2+260);return[Wd/2+x1*s,Hd*.5+y2*s,z2]}
    var idx=[];for(i=0;i<N;i++)idx.push(i);function cz(q){return P(0,0,(q-(N-1)/2)*SP)[2]}idx.sort(function(a,b){return cz(b)-cz(a)});
    idx.forEach(function(f2){var z=(f2-(N-1)/2)*SP,Q=[P(-HW,-HH,z),P(HW,-HH,z),P(HW,HH,z),P(-HW,HH,z)];g.beginPath();g.moveTo(Q[0][0],Q[0][1]);for(var w2=1;w2<4;w2++)g.lineTo(Q[w2][0],Q[w2][1]);g.closePath();g.globalAlpha=.94;g.fillStyle=mix(COL[A[f2]],COL[B[f2]],m);g.fill();g.globalAlpha=.4;g.strokeStyle="#1A2230";g.lineWidth=1.2;g.stroke()});
    g.globalAlpha=1-m;g.strokeStyle="#B3362F";g.lineWidth=3.5;g.lineCap="round";
    for(i=0;i<N-1;i++){if(A[i]!==A[i+1]&&A[i]!==2&&A[i+1]!==2){var p1=P(0,-HH-9,(i-(N-1)/2)*SP),p2=P(0,-HH-9,(i+1-(N-1)/2)*SP);g.beginPath();g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1]);g.stroke()}}
    g.globalAlpha=1;var lr=$("#leg-red");if(lr)lr.style.opacity=Math.max(.25,1-m);
    requestAnimationFrame(draw)}
  draw();
}

/* ---------- nav aktif ---------- */
function nav(){
  var links=[].slice.call(document.querySelectorAll(".bar a[href^='#']")),secs=links.map(function(a){return $(a.getAttribute("href"))});
  if(!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(function(s){s&&io.observe(s)});
}
forest();cost();cmat();recall();kelas();stack();nav();
})();
