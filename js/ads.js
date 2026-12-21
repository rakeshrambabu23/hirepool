// Ad runs in a sandboxed frame (no allow-same-origin), so it cannot read logins saved by this site.
const f=document.createElement("iframe");f.src="ad.html";f.title="Advertisement";
f.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox");
f.style.cssText="width:100%;max-width:728px;height:100px;border:0";document.getElementById("adtop").appendChild(f);
