// 728x90 banner served from a separate site, so it cannot read logins saved on hirepool.online. Scaled down on small screens.
const AD_URL="https://regal-hamster-152231.netlify.app/";
const box=document.createElement("div"),f=document.createElement("iframe");f.title="Advertisement";f.width=728;f.height=90;f.scrolling="no";
f.setAttribute("sandbox","allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");f.src=AD_URL;
box.style.cssText="margin:0 auto 24px;max-width:728px;overflow:hidden";f.style.cssText="display:block;border:0;transform-origin:0 0";
box.append(f);document.querySelector("main").prepend(box);
const fit=()=>{const k=Math.min(1,box.clientWidth/728);f.style.transform=`scale(${k})`;box.style.height=90*k+"px"};
addEventListener("resize",fit);fit();
