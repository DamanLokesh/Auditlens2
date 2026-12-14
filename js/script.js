const sampleClients=[
 {name:"Northstar Technologies",sector:"Technology",score:28,tier:"Low"},
 {name:"BluePeak Foods",sector:"Food & Beverage",score:72,tier:"High"},
 {name:"Vertex Manufacturing",sector:"Manufacturing",score:54,tier:"Medium"},
 {name:"Cedar Retail Group",sector:"Retail",score:39,tier:"Low"},
 {name:"Summit Logistics",sector:"Logistics",score:67,tier:"High"},
 {name:"Orchid Healthcare",sector:"Healthcare",score:48,tier:"Medium"},
 {name:"Silverline Energy",sector:"Energy",score:44,tier:"Medium"},
 {name:"Maple Financial",sector:"Financial Services",score:31,tier:"Low"},
 {name:"BrightPath Media",sector:"Media",score:51,tier:"Medium"}
];
let clients=[...sampleClients],riskChart,benchmarkChart;
const $=id=>document.getElementById(id);
function riskPill(t){return `<span class="risk risk-${t.toLowerCase()}">${t} risk</span>`}
function rows(list){return list.map(c=>`<tr><td class="company-name">${escapeText(c.name)}</td><td>${escapeText(c.sector)}</td><td>${c.score}/100</td><td>${riskPill(c.tier)}</td></tr>`).join("")}
function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function render(){
 $("recentRows").innerHTML=rows(clients.slice(0,5));
 $("clientRows").innerHTML=clients.map(c=>`<tr><td class="company-name">${escapeText(c.name)}</td><td>${escapeText(c.sector)}</td><td>${c.score}/100</td><td>${riskPill(c.tier)}</td><td><button class="link-btn" onclick="showClient('${escapeText(c.name)}')">View details</button></td></tr>`).join("");
 $("reportRows").innerHTML=clients.slice(0,5).map(c=>`<tr><td class="company-name">${escapeText(c.name)}</td><td>Risk screening summary</td><td>${riskPill(c.tier)}</td><td>Demo</td><td><button class="link-btn" onclick="notify('PDF export will be connected to your backend later.')">Export ↗</button></td></tr>`).join("");
 $("totalClients").textContent=clients.length;
 $("assessed").textContent=clients.length;
 $("highRisk").textContent=clients.filter(c=>c.tier==="High").length;
 $("mediumRisk").textContent=clients.filter(c=>c.tier==="Medium").length;
}
function showClient(name){const c=clients.find(x=>x.name===name);if(c)notify(`${c.name}: ${c.sector} · Sample score ${c.score}/100 · ${c.tier} risk`)}
function notify(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function openPage(id){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 $(id).classList.add("active");
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
 const names={overview:"Overview",clients:"Client portfolio",data:"Financial data",benchmark:"Benchmarking",reports:"Reports"};
 $("crumb").textContent=names[id];$("sidebar").classList.remove("open");
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>openPage(b.dataset.page)));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openPage(b.dataset.open)));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("themeBtn").addEventListener("click",()=>document.body.classList.toggle("dark"));
$("search").addEventListener("input",e=>{$("clientRows").innerHTML=clients.filter(c=>(c.name+" "+c.sector).toLowerCase().includes(e.target.value.toLowerCase())).map(c=>`<tr><td class="company-name">${escapeText(c.name)}</td><td>${escapeText(c.sector)}</td><td>${c.score}/100</td><td>${riskPill(c.tier)}</td><td><button class="link-btn" onclick="showClient('${escapeText(c.name)}')">View details</button></td></tr>`).join("")});
$("addClientBtn").addEventListener("click",()=>$("clientModal").classList.add("show"));
$("closeModal").addEventListener("click",()=>$("clientModal").classList.remove("show"));
$("clientModal").addEventListener("click",e=>{if(e.target===$("clientModal"))$("clientModal").classList.remove("show")});
$("clientForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);clients.unshift({name:f.get("name"),sector:f.get("sector"),score:0,tier:"Low"});render();$("clientModal").classList.remove("show");e.target.reset();notify("Added to demo portfolio. Refreshing the page will reset this sample.");});
const drop=$("dropArea"),input=$("fileInput");
drop.addEventListener("click",()=>input.click());
drop.addEventListener("dragover",e=>{e.preventDefault();drop.classList.add("drag")});
drop.addEventListener("dragleave",()=>drop.classList.remove("drag"));
drop.addEventListener("drop",e=>{e.preventDefault();drop.classList.remove("drag");if(e.dataTransfer.files.length){input.files=e.dataTransfer.files;showFile()}});
input.addEventListener("change",showFile);
function showFile(){const f=input.files[0];if(!f)return;$("fileName").textContent=`Selected: ${f.name} (${(f.size/1024).toFixed(1)} KB)`;$("previewBtn").disabled=!f.name.toLowerCase().endsWith(".csv");}
$("previewBtn").addEventListener("click",()=>{const f=input.files[0];if(f)notify(`Selected ${f.name}. Backend upload is not connected yet.`)});
render();
riskChart=new Chart($("riskChart"),{type:"doughnut",data:{labels:["Low","Medium","High"],datasets:[{data:[3,4,2],backgroundColor:["#4aa88a","#e2ac50","#d96a75"],borderWidth:0,hoverOffset:7}]},options:{responsive:true,maintainAspectRatio:false,cutout:"76%",plugins:{legend:{display:false}}}});
benchmarkChart=new Chart($("benchmarkChart"),{type:"bar",data:{labels:sampleClients.map(c=>c.name),datasets:[{label:"Illustrative risk score",data:sampleClients.map(c=>c.score),backgroundColor:"#7394c8",borderRadius:6,maxBarThickness:34}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,max:100,grid:{color:"#edf0f5"}},x:{grid:{display:false},ticks:{font:{size:9}}}},plugins:{legend:{display:false}}}});
