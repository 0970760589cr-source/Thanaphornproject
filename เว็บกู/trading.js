const ctx = document.getElementById("candleChart");

let price = 1250;
let candles = [];

function generateCandle(prev){
  const open = prev;
  const close = open + (Math.random() - 0.5) * 18;
  const high = Math.max(open, close) + Math.random() * 8;
  const low  = Math.min(open, close) - Math.random() * 8;
  return { o: open, h: high, l: low, c: close };
}

// สร้างแท่งเริ่มต้น
for(let i=0;i<40;i++){
  const k = generateCandle(price);
  price = k.c;
  candles.push({
    x: new Date(Date.now() + i * 60000),
    ...k
  });
}

const chart = new Chart(ctx, {
  type: 'candlestick',
  data: {
    datasets: [{
      label: 'XAUUSD',
      data: candles,
      borderColor:'#0f172a',
      color:{
        up:'#22c55e',
        down:'#ef4444',
        unchanged:'#64748b'
      }
    }]
  },
  options:{
    responsive:true,
    plugins:{
      legend:{display:false}
    },
    scales:{
      x:{
        ticks:{color:'#94a3b8'},
        grid:{color:'rgba(255,255,255,0.04)'}
      },
      y:{
        ticks:{color:'#94a3b8'},
        grid:{color:'rgba(255,255,255,0.04)'}
      }
    }
  }
});

// ===== REALTIME UPDATE =====
setInterval(()=>{
  const last = candles[candles.length-1];
  const next = generateCandle(last.c);

  candles.push({ x:new Date(), ...next });
  candles.shift();
  chart.update();

  // UI Update
  const livePrice = document.getElementById("livePrice");
  const liveChange = document.getElementById("liveChange");
  const signal = document.getElementById("signal");
  const conf = document.getElementById("confidence");

  const diff = next.c - last.c;
  const up = diff >= 0;

  livePrice.textContent = next.c.toFixed(2);
  livePrice.className = "price " + (up ? "up":"down");

  liveChange.textContent = (up?"+":"") + (diff/10).toFixed(2) + "%";
  liveChange.className = "change " + (up ? "up":"down");

  signal.textContent = up ? "📈 BUY" : "📉 SELL";
  signal.className = up ? "buy":"sell";
  conf.textContent = "Confidence " + (65 + Math.floor(Math.random()*25)) + "%";

}, 1500);
