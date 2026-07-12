<style>

/* ===== LETTER ===== */

.letter{
    background:#6d2333;
    padding:90px 20px;
    display:flex;
    justify-content:center;
}

.paper{
    max-width:750px;
    background:#fffdf8;
    color:#5b2b33;
    padding:40px;
    border-radius:20px;
    box-shadow:0 15px 40px rgba(0,0,0,.25);
}

.paper h2{
    text-align:center;
    margin-bottom:25px;
    font-family:'Playfair Display',serif;
}

.paper p{
    line-height:2;
    font-size:17px;
}

/* ===== MUSIC ===== */

.music{
    padding:80px 20px;
    text-align:center;
    background:#f8f3ef;
    color:#5b2b33;
}

.music button{
    margin-top:20px;
    padding:15px 35px;
    border:none;
    border-radius:50px;
    background:#6d2333;
    color:white;
    font-size:17px;
    cursor:pointer;
}

/* ===== END ===== */

.end{
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    flex-direction:column;
    text-align:center;
    background:linear-gradient(135deg,#4b0f1f,#1e0b10);
}

.end h1{
    font-family:'Great Vibes';
    font-size:70px;
}

.end h2{
    margin:20px 0;
    font-family:'Playfair Display';
    font-size:45px;
}

.end p{
    line-height:2;
    opacity:.9;
}

.end button{
    margin-top:35px;
    padding:16px 40px;
    border:none;
    border-radius:40px;
    cursor:pointer;
    background:white;
    color:#6d2333;
    font-size:16px;
}

</style>

<section class="letter">

<div class="paper">

<h2>💌 A Letter For You</h2>

<p>

Happy Birthday Sayanggku. ❤️

Selamat ulang tahun yang ke-19 yaa.

Semoga semua yang kamu impikan bisa tercapai satu per satu.

Semoga selalu sehat.

Selalu bahagia.

Selalu dikelilingi orang-orang yang tulus menyayangimu.

Terima kasih karena sudah menjadi bagian dari hidupku.

Terima kasih untuk semua tawa, perhatian, dan kenangan yang sudah kita lewati bersama.

Aku berharap di umurmu yang baru ini, kamu semakin kuat menghadapi apa pun, semakin sukses, dan semakin banyak alasan untuk tersenyum.

Semoga kita masih bisa menciptakan banyak cerita indah bersama.

I love you.

Today.

Tomorrow.

And Every Summertime. 🤎

</p>

</div>

</section>

<section class="music">

<h2>🎵 Every Summertime</h2>

<p>- NIKI -</p>

<audio id="music" controls>
<source src="music/every-summertime.mp3" type="audio/mp3">
</audio>

</section>

<section class="end">

<h1>Happy Birthday</h1>

<h2>Sayanggku ❤️</h2>

<p>

Thank you for being born.

Thank you for existing.

I Love You More Than Yesterday,

Less Than Tomorrow.

</p>

<button onclick="window.scrollTo({top:0,behavior:'smooth'})">

Replay Memories ❤️

</button>

</section>

<script>

const loading=document.getElementById("loading");
const open=document.getElementById("open");

open.onclick=()=>{

loading.style.opacity="0";

setTimeout(()=>{
loading.style.display="none";
},1000);

for(let i=0;i<70;i++){

setTimeout(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","🤍","🤎"][Math.floor(Math.random()*3)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

},i*120);

}

};

</script>

</body>

</html>