const menuToggle=document.getElementById("menuToggle");
const sidebar=document.getElementById("sidebar");
const overlay=document.getElementById("mobileOverlay");

menuToggle.onclick=()=>{
sidebar.classList.toggle("open");
overlay.classList.toggle("active");
}

overlay.onclick=()=>{
sidebar.classList.remove("open");
overlay.classList.remove("active");
}

const contentData={

about:{
title:"Gan Tania",
subtitle:"Tentang Saya",
body:`
<p>Halo! Saya <b>Gan Tania</b>.</p>

<p>Umur : <b>18 Tahun</b></p>

<p>Tanggal Lahir : <b>03-07-2007</b></p>

<p>Saya memiliki hobi memasak dan bermain game.</p>
`
},

portfolio:{
title:"Portfolio",
subtitle:"Project Saya",
body:`

<div class="project-grid">

<div class="project">
    <img src="assets/project1.jpg" alt="Project 1">
</div>

<div class="project">
    <img src="assets/project2.jpg" alt="Project 2">
</div>

<div class="project">
    <img src="assets/project3.jpg" alt="Project 3">
</div>

</div>

`
},

services:{
title:"Hobi",
subtitle:"Hal Yang Saya Sukai",
body:`

<p>🍳 Memasak</p>

<br>

<p>🎮 Game Favorit :</p>

<ul style="margin-top:10px">

<li>Valorant</li>

<li>Mobile Legends</li>

<li>Roblox</li>

</ul>

`
},

contact:{
title:"Contact",
subtitle:"TikTok",
body:`

<p>Follow akun TikTok saya 👇</p>

<a class="contact-btn"
href="https://www.tiktok.com/@__niiiikaaa?_r=1&_t=ZS-98ExCq4hzkK"
target="_blank">

<i class="fab fa-tiktok"></i> @__niiiikaaa

</a>

`
}

};

const nav=document.querySelectorAll(".nav-item");

const title=document.getElementById("content-title");
const sub=document.getElementById("content-subtitle");
const body=document.getElementById("content-body");

nav.forEach(item=>{

item.onclick=(e)=>{

e.preventDefault();

nav.forEach(n=>n.classList.remove("active"));

item.classList.add("active");

const key=item.getAttribute("href").substring(1);

title.innerHTML=contentData[key].title;
sub.innerHTML=contentData[key].subtitle;
body.innerHTML=contentData[key].body;

sidebar.classList.remove("open");
overlay.classList.remove("active");

}

});