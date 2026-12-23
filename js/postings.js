// Platform job openings: shared helpers + admin panel section
const pEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const openingLink=id=>new URL("job.html?id="+id,location.href).href;

async function initPostings(){
 const F=[["title","Job title *"],["company","Company"],["location","Location *"],["experience","Experience"],["salary","Salary"],["apply_to","Apply: email, +919876543210 or https:// link *"]];
 document.querySelector(".main").insertAdjacentHTML("beforeend",`<div class="card" style="margin-top:14px" id="jobsec"><h2 id="oh">Add job</h2><form id="of" novalidate>
 <div class="two">${F.map(([k,l])=>`<div><label for="o_${k}">${l}</label><input id="o_${k}" name="${k}"></div>`).join("")}
 <div><label for="o_cat">Category</label><select id="o_cat" name="category"><option>NDT</option><option>Software</option><option>Other</option></select></div>
 <div><label for="o_ld">Last date</label><input id="o_ld" name="last_date" type="date"></div></div>
 <label for="o_d">Description *</label><textarea id="o_d" name="description" rows="5" maxlength="5000"></textarea>
 <div class="err" id="oe" role="alert"></div><button class="btn" id="ob">Add job</button> <button type="button" class="btn sec" id="oc" style="display:none">Cancel edit</button></form>
 <div class="bar" style="margin-top:18px"><button type="button" class="btn red sm" id="odel" disabled>Delete selected (0)</button><span id="opi" style="flex:1;text-align:right;color:var(--mut)"></span><button type="button" class="btn sec sm" id="opp">Previous</button><button type="button" class="btn sec sm" id="opn">Next</button></div>
 <div class="tw"><table><thead><tr><th style="width:36px"><input type="checkbox" id="oall" aria-label="Select all on this page" style="width:auto"></th><th>Job</th><th>Category</th><th>Status</th><th></th></tr></thead><tbody id="ol"></tbody></table></div></div>`);
 const f=document.getElementById("of"),er=m=>document.getElementById("oe").textContent=m;let list=[],eid=null,pg=0,sel=new Set();const PER=25;
 const reset=()=>{eid=null;f.reset();document.getElementById("oh").textContent="Add job";document.getElementById("ob").textContent="Add job";document.getElementById("oc").style.display="none";er("")};
 document.getElementById("oc").onclick=reset;
 const load=async()=>{const {data,error}=await sb.from("openings").select("*").order("created_at",{ascending:false});
  if(error)return er(error.message);list=data;sel=new Set([...sel].filter(i=>data.some(o=>o.id==i)));draw()};
 const draw=()=>{const pages=Math.max(1,Math.ceil(list.length/PER));pg=Math.min(pg,pages-1);const rows=list.slice(pg*PER,pg*PER+PER);
  document.getElementById("ol").innerHTML=rows.map(o=>`<tr><td><input type="checkbox" class="osel" data-id="${o.id}" aria-label="Select job" style="width:auto"${sel.has(o.id)?" checked":""}></td><td><b>${pEsc(o.title)}</b></td><td>${pEsc(o.category)}</td><td>${o.last_date&&o.last_date<today()?"Expired":pEsc(o.status)}</td><td><button class="btn sec sm" data-a="copy" data-id="${o.id}">Copy link</button> <button class="btn sec sm" data-a="edit" data-id="${o.id}">Edit</button> <button class="btn sec sm" data-a="toggle" data-id="${o.id}">${o.status=="Open"?"Close":"Reopen"}</button> <button class="btn red sm" data-a="del" data-id="${o.id}">Delete</button></td></tr>`).join("")||`<tr><td colspan="5" class="empty">No jobs added yet.</td></tr>`;
  document.getElementById("opi").textContent=list.length?`Page ${pg+1} of ${pages} · ${list.length} jobs`:"";
  document.getElementById("opp").disabled=pg==0;document.getElementById("opn").disabled=pg>=pages-1;
  const all=document.getElementById("oall");all.checked=rows.length>0&&rows.every(o=>sel.has(o.id));
  const d=document.getElementById("odel");d.textContent=`Delete selected (${sel.size})`;d.disabled=!sel.size};
 const go=n=>{pg+=n;draw();document.getElementById("jobsec").scrollIntoView({behavior:"smooth"})};
 document.getElementById("opp").onclick=()=>go(-1);document.getElementById("opn").onclick=()=>go(1);
 document.getElementById("oall").onchange=e=>{list.slice(pg*PER,pg*PER+PER).forEach(o=>e.target.checked?sel.add(o.id):sel.delete(o.id));draw()};
 document.getElementById("ol").onchange=e=>{const c=e.target.closest(".osel");if(!c)return;c.checked?sel.add(c.dataset.id):sel.delete(c.dataset.id);draw()};
 document.getElementById("odel").onclick=async()=>{const ids=[...sel];if(!ids.length||!confirm(`Delete ${ids.length} selected job${ids.length>1?"s":""}? This cannot be undone.`))return;
  const b=document.getElementById("odel");b.disabled=true;
  for(let i=0;i<ids.length;i+=100){const {error}=await sb.from("openings").delete().in("id",ids.slice(i,i+100));if(error){b.disabled=false;return fail(error)}}
  sel.clear();toast(`${ids.length} job${ids.length>1?"s":""} deleted.`);load()};
 document.getElementById("ol").onclick=async e=>{const b=e.target.closest("button");if(!b)return;const {a,id}=b.dataset;
  if(a=="copy"){await navigator.clipboard.writeText(openingLink(id));return toast("Link copied")}
  if(a=="edit"){const o=list.find(x=>x.id==id);eid=id;for(const [k,v] of Object.entries(o))if(f.elements[k])f.elements[k].value=v??"";
   document.getElementById("oh").textContent="Edit job";document.getElementById("ob").textContent="Save changes";document.getElementById("oc").style.display="";return f.scrollIntoView({behavior:"smooth"})}
  if(a=="del"&&!confirm("Delete this job?"))return;
  const q=sb.from("openings"),{error}=a=="del"?await q.delete().eq("id",id):await q.update({status:list.find(x=>x.id==id).status=="Open"?"Closed":"Open"}).eq("id",id);
  if(error)return fail(error);sel.delete(id);load()};
 f.onsubmit=async e=>{e.preventDefault();er("");
  const row=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,v.trim()||null]));
  if(!row.title||!row.location||!row.apply_to||(row.description||"").length<10)return er("Fill title, location, apply contact and a description (10+ characters).");
  if(!/^(https:\/\/\S+|[^@\s]+@[^@\s]+\.[^@\s]+|\+\d{8,15})$/i.test(row.apply_to))return er("Apply field needs an email, a number like +919876543210, or an https:// link.");
  const btn=document.getElementById("ob");btn.disabled=true;
  const {error}=eid?await sb.from("openings").update(row).eq("id",eid):await sb.from("openings").insert(row);btn.disabled=false;
  if(error)return er(error.message);
  const was=eid;reset();toast(was?"Job updated.":"Job added. Use Copy link to share it.");load()};
 load()}
