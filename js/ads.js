// Ad loads in the top slot, only on the jobs subdomain (keeps main-site logins out of the ad script's reach).
if(location.hostname.startsWith("jobs.")){
 const s=document.createElement("script");s.dataset.zone="12537373";s.src="https://nap5k.com/tag.min.js";s.async=true;document.getElementById("adtop").appendChild(s)}
