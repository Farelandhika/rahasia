function sendWA(){
  let phone = "+6285755672948"; // GANTI nomor kamu
  let message = "🌙 Hai kamu... Di malam yang indah ini aku mau jujur 💖 Aku suka sama kamu. Mau gak jadi temen deketku?";
  
  let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}

function moveNo(){
  let btn = document.querySelector(".no");
  let x = Math.random() * (window.innerWidth - 120);
  let y = Math.random() * (window.innerHeight - 120);
  btn.style.position = "absolute";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

// hearts animation
setInterval(()=>{
  let heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },6000);
},300);
