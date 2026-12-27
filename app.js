const canvas=document.getElementById('art'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
let cfg={glow:78,spark:65,motion:45,size:90},running=true,t0=performance.now(),seed=11;
function rand(n){let x=Math.sin(n*127.1+seed*74.7)*43758.5453;return x-Math.floor(x)}
function petal(cx,cy,angle,len,w,t,scale){
 ctx.save();ctx.translate(cx,cy);ctx.rotate(angle+t*.025);
 const L=len*scale,W=w*scale;
 let g=ctx.createLinearGradient(0,-L*.2,0,-L);g.addColorStop(0,'#fff0f5');g.addColorStop(.22,'#ffb6d3');g.addColorStop(.7,'#f45b9e');g.addColorStop(1,'#a92369');
 ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-W*.8,-L*.25,-W*1.12,-L*.75,0,-L);ctx.bezierCurveTo(W*1.12,-L*.75,W*.8,-L*.25,0,0);ctx.closePath();
 ctx.shadowColor='#ff5da8';ctx.shadowBlur=18*cfg.glow/78;ctx.fillStyle=g;ctx.fill();
 ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,225,239,.58)';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,-5);ctx.quadraticCurveTo(2,-L*.52,0,-L*.96);ctx.stroke();
 for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(0,-L*.1);ctx.quadraticCurveTo(i*W*.28,-L*.48,i*W*.3,-L*.83);ctx.strokeStyle='rgba(255,221,236,.18)';ctx.lineWidth=.8;ctx.stroke()}
 ctx.restore()
}
function flower(x,y,s,t,tilt=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(tilt+Math.sin(t*.7)*.018*cfg.motion/45);ctx.scale(s,s);
 // back petals
 for(let i=0;i<6;i++)petal(0,0,i*Math.PI/3,170,61,t,1);
 for(let i=0;i<6;i++)petal(0,0,i*Math.PI/3+Math.PI/6,145,54,t,1);
 // throat
 let rg=ctx.createRadialGradient(0,0,2,0,-15,53);rg.addColorStop(0,'#fff4d9');rg.addColorStop(.3,'#ffc3d9');rg.addColorStop(1,'#d93480');
 ctx.fillStyle=rg;ctx.beginPath();ctx.ellipse(0,-5,36,28,0,0,Math.PI*2);ctx.fill();
 // stamens
 for(let i=0;i<6;i++){let a=i*Math.PI/3+.2;ctx.save();ctx.rotate(a);ctx.strokeStyle='#ffe4d6';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-8);ctx.quadraticCurveTo(13,-45,8,-87);ctx.stroke();ctx.fillStyle='#8d2348';ctx.shadowColor='#ff9e75';ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(8,-88,7,15,-.2,0,Math.PI*2);ctx.fill();ctx.restore()}
 ctx.restore()
}
function draw(now){
 const w=canvas.width,h=canvas.height,dpr=Math.min(devicePixelRatio||1,2),rect=canvas.getBoundingClientRect();
 if(canvas.width!==Math.round(rect.width*dpr)||canvas.height!==Math.round(rect.height*dpr)){canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr)}
 ctx.setTransform(canvas.width/900,0,0,canvas.height/900,0,0);
 const t=(now-t0)/1000*(cfg.motion/45);ctx.clearRect(0,0,900,900);
 let bg=ctx.createRadialGradient(450,410,20,450,450,540);bg.addColorStop(0,'#321329');bg.addColorStop(.48,'#180c1d');bg.addColorStop(1,'#09060d');ctx.fillStyle=bg;ctx.fillRect(0,0,900,900);
 // subtle haze
 for(let i=0;i<5;i++){let x=140+i*160+Math.sin(t*.2+i)*35;let g=ctx.createRadialGradient(x,400,0,x,400,190);g.addColorStop(0,'rgba(255,120,177,.045)');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-200,200,400,430)}
 // stems and leaves
 ctx.lineCap='round';ctx.lineWidth=8;ctx.strokeStyle='#719b68';ctx.shadowColor='#a5d98d';ctx.shadowBlur=12;
 ctx.beginPath();ctx.moveTo(450,820);ctx.bezierCurveTo(430,650,470,480,465,300);ctx.stroke();
 ctx.beginPath();ctx.moveTo(450,820);ctx.bezierCurveTo(330,690,300,550,260,440);ctx.stroke();
 ctx.beginPath();ctx.moveTo(450,820);ctx.bezierCurveTo(550,670,625,540,670,410);ctx.stroke();ctx.shadowBlur=0;
 function leaf(x,y,rot,sc){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);let gr=ctx.createLinearGradient(0,0,0,-150);gr.addColorStop(0,'#355f42');gr.addColorStop(.5,'#9acb7d');gr.addColorStop(1,'#e4f5c9');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-78,-85,-150,-150);ctx.quadraticCurveTo(-65,-165,0,0);ctx.fill();ctx.strokeStyle='#d5edb5';ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-65,-80,-145,-148);ctx.stroke();ctx.restore()}
 leaf(440,680,-1.0,1);leaf(480,610,.75,.9);leaf(425,735,-2.1,.75);
 // small bud
 ctx.save();ctx.translate(630,355);ctx.rotate(-.55+Math.sin(t)*.02);let bud=ctx.createLinearGradient(-30,0,30,-180);bud.addColorStop(0,'#8e285d');bud.addColorStop(.5,'#f48ab6');bud.addColorStop(1,'#ffd6e4');ctx.fillStyle=bud;ctx.shadowColor='#ff71b0';ctx.shadowBlur=25;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-70,-45,-45,-150,0,-190);ctx.bezierCurveTo(60,-150,75,-55,0,0);ctx.fill();ctx.restore();
 flower(440,330,.95*cfg.size/90,t,.03);flower(285,520,.70*cfg.size/90,t+1,-.55);
 // sparks
 for(let i=0;i<Math.round(190*cfg.spark/65);i++){let x=rand(i*3+1)*900,y=rand(i*7+2)*900;let phase=(t*.5+rand(i*9+3)*6.28),a=.25+.75*(.5+.5*Math.sin(phase));let r=.6+rand(i*11+4)*2.1;ctx.globalAlpha=a;ctx.fillStyle=i%5===0?'#ffe5b7':'#ffd8eb';ctx.shadowColor='#ff80bd';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(x+Math.sin(t+i)*3,y+Math.cos(t*.7+i)*4,r,0,Math.PI*2);ctx.fill();if(i%17===0){ctx.strokeStyle='#fff1f7';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke()}}
 ctx.globalAlpha=1;ctx.shadowBlur=0;
 // vignette
 let vg=ctx.createRadialGradient(450,430,260,450,450,600);vg.addColorStop(.5,'transparent');vg.addColorStop(1,'rgba(0,0,0,.48)');ctx.fillStyle=vg;ctx.fillRect(0,0,900,900);
 if(running)requestAnimationFrame(draw)
}
function sync(){for(let k in cfg){$(k).value=cfg[k];$(k+'Val').textContent=cfg[k]+'%'}}
['glow','spark','motion','size'].forEach(k=>$(k).addEventListener('input',e=>{cfg[k]=+e.target.value;$(k+'Val').textContent=cfg[k]+'%';if(!running){running=true;requestAnimationFrame(draw);$('toggle').textContent='Pause animation';$('status').textContent='ANIMATION ON'}}));
$('toggle').onclick=()=>{running=!running;$('toggle').textContent=running?'Pause animation':'Resume animation';$('status').textContent=running?'ANIMATION ON':'PAUSED';if(running)requestAnimationFrame(draw)};
$('reset').onclick=()=>{cfg={glow:78,spark:65,motion:45,size:90};sync()};
$('random').onclick=()=>{seed=Math.floor(Math.random()*9999);cfg={glow:Math.floor(45+Math.random()*55),spark:Math.floor(25+Math.random()*75),motion:Math.floor(15+Math.random()*80),size:Math.floor(70+Math.random()*40)};sync()};
$('download').onclick=()=>{const a=document.createElement('a');a.download='glowing-lilies-artwork.png';a.href=canvas.toDataURL('image/png');a.click()};
sync();requestAnimationFrame(draw);