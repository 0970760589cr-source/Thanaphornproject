const canvas = document.getElementById("navChart");
const ctx = canvas.getContext("2d");

function resize(){
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener("resize", resize);

let t = 0;

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.beginPath();
  for(let x=0;x<canvas.width;x++){
    const y =
      canvas.height/2 +
      Math.sin((x+t)*0.02)*8 +
      Math.sin((x+t)*0.008)*12;

    if(x===0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  }

  ctx.strokeStyle = getComputedStyle(document.querySelector(".navbar"))
    .getPropertyValue("--graph");
  ctx.lineWidth = 2;
  ctx.shadowBlur = 18;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.stroke();

  t+=2;
  requestAnimationFrame(draw);
}

draw();
const links = document.querySelectorAll(".nav-links a");
const graph = document.querySelector(".nav-graph");

function moveGraph(){
  const active = document.querySelector(".nav-links a.active");
  if(!active) return;

  const rect = active.getBoundingClientRect();
  const navRect = document.querySelector(".navbar").getBoundingClientRect();

  graph.style.transform =
    `translateX(${rect.left - navRect.left}px)`;
  graph.style.width = rect.width + "px";
}

moveGraph();
window.addEventListener("resize", moveGraph);
