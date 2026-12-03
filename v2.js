try{sessionStorage.skyHome=location.pathname.split("/").pop()||"accueil-a.html"}catch(e){}
const N="21622900648";
const $=id=>document.getElementById(id);
// dans le cadre téléphone, le sélecteur A/B est hors du téléphone
if(window.self!==window.top){const d=document.querySelector(".demo");if(d)d.style.display="none"}
// heure de Sousse
function tick(){const t=new Date().toLocaleTimeString("fr-FR",{timeZone:"Africa/Tunis",hour:"2-digit",minute:"2-digit"});document.querySelectorAll("[data-clock]").forEach(e=>e.textContent=t)}
tick();setInterval(tick,15000);
// menu mobile
document.querySelector(".burger")?.addEventListener("click",()=>document.querySelector("header").classList.toggle("open"));
document.querySelectorAll("header nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("header").classList.remove("open")));
// réservation vers WhatsApp
const F=$("book");
if(F)F.addEventListener("submit",e=>{
  e.preventDefault();
  const g=id=>($(id)&&$(id).value)||"à préciser";
  const v=(F.querySelector("input[name=veh]:checked")||$("veh")||{}).value||"à préciser";
  const t=`Bonjour Sky Bridge, je souhaite réserver un transfert.\nDépart : ${g("dep")}\nArrivée : ${g("arr")}\nDate : ${g("date").replace("T"," à ")}\nPassagers : ${g("pax")}\nVéhicule : ${v}`;
  window.open(`https://wa.me/${N}?text=${encodeURIComponent(t)}`,"_blank");
});
// demande de voyage vers WhatsApp
const T=$("trip");
if(T)T.addEventListener("submit",e=>{
  e.preventDefault();
  const g=id=>($(id)&&$(id).value)||"à préciser";
  const t=`Bonjour Sky Bridge, je prépare un voyage en Tunisie.\nJe cherche : ${g("ty")}\nDestination : ${g("ds")}\nDates : ${g("dt")}\nVoyageurs : ${g("np")}`;
  window.open(`https://wa.me/${N}?text=${encodeURIComponent(t)}`,"_blank");
});
// choix d'un véhicule depuis la flotte
document.querySelectorAll("[data-v]").forEach(b=>b.addEventListener("click",()=>{
  if(!F){window.open(`https://wa.me/${N}?text=${encodeURIComponent("Bonjour Sky Bridge, je souhaite un transfert en "+b.dataset.v+".")}`,"_blank");return}
  const r=document.querySelector(`input[name=veh][value="${b.dataset.v}"]`);if(r)r.checked=true;
  F.scrollIntoView({behavior:"smooth",block:"center"});
}));
// carte de la côte
const L=$("line");
if(L){
  const PL='<svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>';
  const ST=[{n:"Tunis-Carthage",t:"Aéroport",a:1,f:"Aéroport de Tunis-Carthage"},{n:"Hammamet",t:"Plages et hôtels",f:"Hammamet"},{n:"Enfidha",t:"Aéroport Enfidha-Hammamet",a:1,f:"Aéroport d'Enfidha-Hammamet"},{n:"Sousse",t:"Médina et station",f:"Sousse"},{n:"Monastir",t:"Aéroport Monastir-Skanès",a:1,f:"Aéroport de Monastir-Skanès"}];
  const KM=[65,25,45,20];let sel=[];
  L.innerHTML=ST.map((s,i)=>`<button type="button" class="stop${s.a?" air":""}" data-i="${i}"><span class="dot">${s.a?PL:""}</span><span><span class="nm">${s.n}</span><span class="tg">${s.t}</span></span></button>`+(i<KM.length?`<div class="seg" data-s="${i}"><span>${KM[i]} km</span></div>`:"")).join("");
  const draw=()=>{
    const two=sel.length==2,a=two?Math.min(...sel):0,b=two?Math.max(...sel):0;
    L.querySelectorAll(".stop").forEach(x=>x.classList.toggle("on",sel.includes(+x.dataset.i)));
    L.querySelectorAll(".seg").forEach(x=>{const k=+x.dataset.s;x.classList.toggle("hl",two&&k>=a&&k<b)});
    if(two){$("pk").textContent=`${ST[sel[0]].n} → ${ST[sel[1]].n} · environ ${KM.slice(a,b).reduce((x,y)=>x+y,0)} km`;$("pks").textContent="Le prix vous est annoncé sur WhatsApp avant de confirmer.";$("pkb").style.display=""}
    else{$("pk").textContent=sel.length?"Départ : "+ST[sel[0]].n:"Choisissez votre départ";$("pks").textContent=sel.length?"Maintenant, touchez votre arrivée.":"Puis votre arrivée. Distances approximatives par la route.";$("pkb").style.display="none"}
  };
  L.addEventListener("click",e=>{const s=e.target.closest(".stop");if(!s)return;const i=+s.dataset.i;sel=(sel.length==2||sel[0]===i)?[i]:[...sel,i];draw()});
  $("pkb").addEventListener("click",()=>{if(!F){window.open(`https://wa.me/${N}?text=${encodeURIComponent(`Bonjour Sky Bridge, je souhaite un transfert : ${ST[sel[0]].f} vers ${ST[sel[1]].f}.`)}`,"_blank");return}if($("dep"))$("dep").value=ST[sel[0]].f;if($("arr"))$("arr").value=ST[sel[1]].f;F&&F.scrollIntoView({behavior:"smooth",block:"center"})});
}
// diaporama
const S=document.querySelectorAll(".slides img");
if(S.length){let k=0;setInterval(()=>{S[k].classList.remove("on");k=(k+1)%S.length;S[k].classList.add("on");const c=$("cap");if(c)c.textContent=S[k].dataset.c},5200)}
