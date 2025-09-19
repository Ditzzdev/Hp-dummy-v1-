const apps = document.querySelectorAll(".app");
const appOpen = document.getElementById("appOpen");
const navBar = document.getElementById("navBar");

// Foto di folder
const galleryPhotos = ["foto1.jpg","foto2.jpg","foto3.jpg","foto4.jpg"];

function openApp(type){
  appOpen.innerHTML = "";
  let content = "";

  if(type==="calculator"){
    const btns = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","C","+"];
    content = `
      <div class="calc-view">
        <input type="text" id="calcDisplay" readonly>
        <div class="calc-buttons">
          ${btns.map(b=>`<button class="calc-btn ${isNaN(b)&&b!=="."?"operator":"number"}">${b}</button>`).join("")}
        </div>
      </div>
    `;
    appOpen.innerHTML = content;
    const display = appOpen.querySelector("#calcDisplay");
    const buttons = appOpen.querySelectorAll(".calc-btn");
    buttons.forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const val = btn.textContent;
        if(val==="="){
          try { display.value = eval(display.value); } 
          catch(e){ display.value="Error"; }
        } else if(val==="C"){
          display.value = display.value.slice(0,-1);
        } else {
          display.value += val;
        }
      });
    });

  } else if(type==="gallery"){
    if(galleryPhotos.length===0){
      content = `<div><p>Belum ada foto.</p></div>`;
    } else {
      content = `<div class="gallery-grid">` + galleryPhotos.map(src=>`<img src="${src}" alt="Foto">`).join("") + `</div>`;
    }
    appOpen.innerHTML = content;
    const imgs = appOpen.querySelectorAll("img");
    imgs.forEach(img=>{
      img.addEventListener("click", ()=>{
        const full = document.createElement("img");
        full.src = img.src;
        full.className = "gallery-fullscreen";
        appOpen.innerHTML = "";
        appOpen.appendChild(full);
      });
    });

  } else if(type==="phone"){
    content = `
      <div class="phone-view">
        <div id="phoneDisplay"></div>
        <div class="keypad">
          ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(n=>`<button class="keypad-btn">${n}</button>`).join("")}
          <button class="keypad-btn delete-btn">⌫</button>
          <button class="keypad-btn call-btn">Call</button>
        </div>
        <div id="callStatus" class="call-status"></div>
      </div>
    `;
    appOpen.innerHTML = content;
    const display = appOpen.querySelector("#phoneDisplay");
    appOpen.querySelectorAll(".keypad-btn").forEach(btn=>{
      btn.addEventListener("click",()=>{
        const val = btn.textContent;
        if(val==="Call"){
          const status = appOpen.querySelector("#callStatus");
          status.textContent = display.textContent ? "Memanggil " + display.textContent + "..." : "Masukkan nomor dulu!";
        } else if(val==="⌫"){
          display.textContent = display.textContent.slice(0,-1);
        } else {
          display.textContent += val;
        }
      });
    });

  } else if(type==="coming"){
    content = `<div class="coming-view"><h3>Coming Soon…</h3></div>`;
    appOpen.innerHTML = content;
  }

  appOpen.classList.add("active");
}

apps.forEach(app=>{
  app.addEventListener("click",()=>{
    const type = app.dataset.app;
    if(type) openApp(type);
  });
});

navBar.addEventListener("click",()=>{
  appOpen.classList.remove("active");
  appOpen.innerHTML="";
});