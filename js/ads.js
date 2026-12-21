// 300x250 banner at the top of public job pages, in a sandboxed frame so it cannot read site logins.
const f=document.createElement("iframe");f.src="ad.html";f.title="Advertisement";f.width=300;f.height=250;f.scrolling="no";
f.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox");
f.style.cssText="display:block;border:0;margin:0 auto 24px";document.querySelector("main").prepend(f);
