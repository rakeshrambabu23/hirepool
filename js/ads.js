// 728x90 banner at the top of public job pages, sandboxed so it cannot read site logins. Scaled down on small screens.
const box=document.createElement("div"),f=document.createElement("iframe");f.src="ad.html";f.title="Advertisement";f.width=728;f.height=90;f.scrolling="no";
f.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox");
box.style.cssText="margin:0 auto 24px;max-width:728px;overflow:hidden";f.style.cssText="display:block;border:0;transform-origin:0 0";
box.append(f);document.querySelector("main").prepend(box);
const fit=()=>{const k=Math.min(1,box.clientWidth/728);f.style.transform=`scale(${k})`;box.style.height=90*k+"px"};
addEventListener("resize",fit);fit();
