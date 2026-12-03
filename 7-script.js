const CATS={Salary:"#12a37f",Freelance:"#0ea5a4",Food:"#f59e0b",Transport:"#3b82f6",Bills:"#8b5cf6",Shopping:"#ec4899",Health:"#ef4444",Fun:"#f97316"};
const KEY="pocketwise-v1",$=s=>document.querySelector(s);
const fmt=n=>Number(n).toLocaleString("en-US",{maximumFractionDigits:2})+" EGP";
const today=new Date(),iso=d=>d.toISOString().slice(0,10),ago=n=>iso(new Date(today-n*864e5));
const seed=()=>[{id:1,title:"Monthly salary",amount:12000,type:"income",cat:"Salary",date:ago(12)},{id:2,title:"Freelance landing page",amount:2500,type:"income",cat:"Freelance",date:ago(6)},{id:3,title:"Rent share",amount:3500,type:"expense",cat:"Bills",date:ago(11)},{id:4,title:"Groceries",amount:640,type:"expense",cat:"Food",date:ago(5)},{id:5,title:"Internet bill",amount:280,type:"expense",cat:"Bills",date:ago(4)},{id:6,title:"Metro and taxi",amount:210,type:"expense",cat:"Transport",date:ago(3)},{id:7,title:"New headphones",amount:950,type:"expense",cat:"Shopping",date:ago(2)},{id:8,title:"Cinema night",amount:180,type:"expense",cat:"Fun",date:ago(1)}];
let tx=JSON.parse(localStorage.getItem(KEY)||"null")||seed();
const save=()=>{localStorage.setItem(KEY,JSON.stringify(tx));draw()};
const INC=["Salary","Freelance"];const fillCats=()=>{const t=document.querySelector("[name=type]:checked").value;$("#cat").innerHTML=Object.keys(CATS).filter(c=>t==="income"?INC.includes(c):!INC.includes(c)).map(c=>`<option>${c}</option>`).join("")};fillCats();document.querySelectorAll("[name=type]").forEach(r=>r.onchange=fillCats);$("#date").value=iso(today);
$("#monthLbl").textContent=today.toLocaleDateString("en-US",{month:"long",year:"numeric"});
$("#f").onsubmit=e=>{e.preventDefault();tx.unshift({id:Date.now(),title:$("#title").value.trim(),amount:+$("#amount").value,type:document.querySelector("[name=type]:checked").value,cat:$("#cat").value,date:$("#date").value});e.target.reset();fillCats();$("#date").value=iso(today);save()};
$("#list").onclick=e=>{if(e.target.dataset.id){tx=tx.filter(t=>t.id!=e.target.dataset.id);save()}};
$("#filter").onchange=draw;$("#reset").onclick=()=>{tx=seed();save()};
function donut(map){const total=Object.values(map).reduce((a,b)=>a+b,0);let off=0;const r=44,C=2*Math.PI*r;
 const arcs=Object.entries(map).map(([k,v])=>{const len=v/total*C,s=`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${CATS[k]}" stroke-width="16" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;off+=len;return s}).join("");
 $("#donut").innerHTML=total?arcs+`<text x="60" y="58" text-anchor="middle" font-size="9" fill="#6b7491">Spent</text><text x="60" y="71" text-anchor="middle" font-size="11" font-weight="800" fill="#141a2e">${Math.round(total).toLocaleString("en-US")}</text>`:`<circle cx="60" cy="60" r="${r}" fill="none" stroke="#e6e9f2" stroke-width="16"/>`;
 $("#legend").innerHTML=Object.entries(map).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<li><span><i style="background:${CATS[k]}"></i>${k}</span><b>${Math.round(v/total*100)}%</b></li>`).join("")||"<li>No expenses yet</li>"}
function draw(){const inc=tx.filter(t=>t.type==="income").reduce((a,t)=>a+t.amount,0),exp=tx.filter(t=>t.type==="expense").reduce((a,t)=>a+t.amount,0);
 $("#bal").textContent=fmt(inc-exp);$("#inc").textContent=fmt(inc);$("#exp").textContent=fmt(exp);
 const map={};tx.filter(t=>t.type==="expense").forEach(t=>map[t.cat]=(map[t.cat]||0)+t.amount);donut(map);
 const f=$("#filter").value,rows=tx.filter(t=>f==="all"||t.type===f).sort((a,b)=>b.date.localeCompare(a.date));
 $("#list").innerHTML=rows.length?rows.map(t=>`<li><div class="ic" style="background:${CATS[t.cat]}22;color:${CATS[t.cat]}">${t.cat.slice(0,2).toUpperCase()}</div><div class="meta"><b>${t.title.replace(/[<>&]/g,"")}</b><small>${t.cat} · ${t.date}</small></div><span class="amt ${t.type}">${t.type==="income"?"+":"−"}${fmt(t.amount)}</span><button class="del" data-id="${t.id}" aria-label="Delete">×</button></li>`).join(""):'<li class="empty">No transactions yet.</li>'}
draw();
