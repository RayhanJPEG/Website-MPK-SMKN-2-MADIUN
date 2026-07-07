const darkBtn = document.getElementById("darkBtn");

if(darkBtn){
  darkBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
  });
}

const topBtn = document.getElementById("topBtn");

if(topBtn){
  topBtn.addEventListener("click",()=>{
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
}

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbxJ28oQfaPgKMBZ62MVb_osG50ZMXiwK0qpjSyhlH_rddJhoNbij2zs9IWsXirnVD0T/exec";

document
.getElementById("aspirasiForm")
.addEventListener("submit", async(e)=>{

e.preventDefault();

const nama =
document.getElementById("nama").value
|| "Anonim";

const kelas =
document.getElementById("kelas").value;

const aspirasi =
document.getElementById("aspirasiText").value;

const status =
document.getElementById("status");

status.innerHTML = "Mengirim...";

try{

await fetch(WEB_APP_URL,{
method:"POST",
body:JSON.stringify({
nama,
kelas,
aspirasi
})
});

status.innerHTML =
"✅ Aspirasi berhasil dikirim";

e.target.reset();

}catch(err){

status.innerHTML =
"❌ Gagal mengirim";

}

});