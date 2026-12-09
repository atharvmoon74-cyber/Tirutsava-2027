const categoryButtons=[...document.querySelectorAll(".category-button")];
const navHits=[...document.querySelectorAll(".nav-hit")];
function setActiveNav(link){
  navHits.forEach(item=>{
    const active=item===link;
    item.classList.toggle("active",active);
    if(active)item.setAttribute("aria-current","page");
    else item.removeAttribute("aria-current");
  });
}
navHits.forEach(link=>link.addEventListener("click",()=>{
  setActiveNav(link);
}));

const posterCards=[...document.querySelectorAll(".poster-card")];
const emptyState=document.getElementById("emptyState");
const eventDialog=document.getElementById("eventDialog");
const registerDialog=document.getElementById("registerDialog");
const toast=document.getElementById("toast");
let toastTimer;
function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);
}

categoryButtons.forEach(button=>button.addEventListener("click",()=>{
  const filter=button.dataset.filter;
  categoryButtons.forEach(item=>{
    const active=item===button;
    item.classList.toggle("selected",active);
    item.setAttribute("aria-pressed",String(active));
  });
  let visibleCount=0;
  posterCards.forEach(card=>{
    const show=filter==="all"||card.dataset.category===filter;
    card.hidden=!show;if(show)visibleCount++;
  });
  emptyState.hidden=visibleCount>0;
}));

const eventDetails={
  ipl:{title:"IPL AUCTION",meta:["February 23","3:00 PM","LHC-101","Prize Pool: ₹5,000"],description:"Step into the world of cricket franchises and experience the thrill of building your own dream team! The IPL Auction challenges you to think like a franchise owner, strategize, and compete for the ultimate title.",note:"Additional rules and registration information can be added when the official event brief is available."},
  aniquiz:{title:"ANIQUIZ",meta:["Prize Pool: ₹5,000"],description:"AniQuiz, as shown in the supplied Tirutsava 2027 poster artwork.",note:"Official date, time, venue and full event description have not been supplied yet."},
  esports:{title:"ESPORTS",meta:["Prize Pool: ₹5,000"],description:"Esports, as shown in the supplied Tirutsava 2027 poster artwork.",note:"Official date, time, venue and full event description have not been supplied yet."},
  "band-war":{title:"BAND WAR",meta:["Prize Pool: ₹5,000"],description:"Band War poster artwork taken from the full-page visual reference you supplied.",note:"Official date, time, venue and full event description have not been supplied yet."},
  "dance-battle":{title:"DANCE BATTLE",meta:["Prize Pool: ₹5,000"],description:"Dance Battle poster artwork taken from the full-page visual reference you supplied.",note:"Official date, time, venue and full event description have not been supplied yet."}
};

posterCards.forEach(card=>card.addEventListener("click",()=>{
  const info=eventDetails[card.dataset.event]||{
    title:"EVENT NAME",meta:["Bounty: ₹5,000"],
    description:"This is an unassigned poster slot using the supplied blank Wanted template.",
    note:"Replace this placeholder with the approved event title, artwork and details when they are available."
  };
  document.getElementById("dialogTitle").textContent=info.title;
  document.getElementById("dialogMeta").replaceChildren(...info.meta.map(value=>{
    const el=document.createElement("span");el.textContent=value;return el;
  }));
  document.getElementById("dialogDescription").textContent=info.description;
  document.getElementById("dialogNote").textContent=info.note;
  eventDialog.showModal();
}));

document.querySelectorAll(".dialog-close").forEach(button=>button.addEventListener("click",()=>{
  button.closest("dialog").close();
}));
document.querySelector(".back-events").addEventListener("click",()=>{
  eventDialog.close();document.getElementById("events").scrollIntoView({behavior:"smooth"});
});
[eventDialog,registerDialog].forEach(dialog=>dialog.addEventListener("click",event=>{
  if(event.target===dialog)dialog.close();
}));

document.querySelector(".register-link").addEventListener("click",event=>{
  event.preventDefault();registerDialog.showModal();
});
document.getElementById("registerForm").addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const name=String(form.get("name")||"").trim();
  const selected=String(form.get("event")||"");
  registerDialog.close();
  event.currentTarget.reset();
  notify(`Thanks ${name}! Your interest in ${selected} has been noted in this demo.`);
});

document.querySelectorAll(".coming-action").forEach(button=>button.addEventListener("click",()=>{
  const section=button.dataset.coming;
  notify(`${section} announcements are coming soon. Stay tuned!`);
}));

