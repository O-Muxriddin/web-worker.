const worker = new Worker("/worker.js");

document.getElementById("optimizeBtn").addEventListener("click",()=> {
    document.getElementById("result").innerHTML = "Iltimos kuting...";
    worker.postMessage("play");
    worker.onmessage=(evt)=>{    
        document.getElementById("result").innerHTML = evt.data;
    }
}
)

setInterval(()=>{
    const h = String(new Date().getHours());
    const m = String(new Date().getMinutes());
    const s = String(new Date().getSeconds());
    document.getElementById("title").innerHTML = `${h}:${m}:${s}`;
}, 1000);