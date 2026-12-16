// Original pixel landscape. Repaint only when the hero changes size.
(() => {
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  function paint() {
    const mobile = window.innerWidth <= 740;
    const h = mobile ? 225 : 132;
    const w = Math.round(canvas.clientWidth / canvas.clientHeight * h);
    if (!w) return;
    canvas.width = w;
    canvas.height = h;
    let seed = 8543;
    const rand = n => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return Math.floor(seed / 4294967296 * n); };
    const rect = (x,y,a,b,c) => {ctx.fillStyle = c; ctx.fillRect(Math.floor(x), Math.floor(y), a, b);};
    const gradient = (x1,y1,x2,y2,colors) => {
      const grad = ctx.createLinearGradient(x1,y1,x2,y2);
      colors.forEach(([n,c]) => grad.addColorStop(n,c));
      return grad;
    };
    const glow = (x,y,r,c) => {
      const grad = ctx.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,c); grad.addColorStop(1,'transparent');
      rect(x-r,y-r,r*2,r*2,grad);
    };
    const disc = (x,y,r,c) => {
      for(let j=-r;j<=r;j++){
        const d = Math.round(Math.sqrt(r*r-j*j));
        rect(x-d,y+j,d*2+1,1,c);
      }
    };
    function star(x,y,r,c) {
      rect(x-r,y,r*2+1,1,c);rect(x,y-r,1,r*2+1,c);
      if(r>2) rect(x-1,y-1,3,3,c);
      rect(x,y,1,1,'#fffaff');
    }

    const cx = Math.round(mobile ? w*.58 : w*.5 + Math.min(w*.216,115));
    const cy = h - (mobile ? 60 : 75);
    const moonX = Math.min(cx+105,w-24);
    const moonY = cy - (mobile ? 29 : 23);
    rect(0,0,w,h,gradient(0,h-133,0,h,[[0,'#14102f'],[.32,'#352067'],[.67,'#8e53cd'],[.83,'#d796db'],[1,'#473195']]));
    glow(moonX,moonY,76,'#a982f880');
    for(let i=0;i<w*.49;i++) {
      const x=rand(w),y=rand(h-32);
      rect(x,y,1,1,['#e6d9ff','#bba5fb','#9967dd','#8d68d4'][rand(4)]);
    }
    [[-64,-30,2],[-83,8,1],[-18,-32,1],[34,-20,2],[10,25,1],[61,5,1],[117,-38,1],[141,-5,2],[-120,-4,2]].forEach(([x,y,r])=>star(cx+x,cy+y,r,'#d8c5ff'));
    for(const [x,y,l] of [[cx-121,cy-13,12],[cx+48,cy-37,9],[cx-39,cy-38,5]]) {
      for(let i=0;i<l;i++) rect(x+i*2,y-i,2,1,`rgba(189,166,255,${.9-i/l})`);
    }
    const radius=mobile ? 13 : 19;
    glow(moonX,moonY,40,'#e7caff88');
    disc(moonX,moonY,radius,'#e3c4ff');
    disc(moonX-2,moonY-1,radius-2,'#fff0ff');
    [[-6,-3,2],[-7,2,1],[4,-8,1],[5,5,3],[1,8,1]].forEach(([x,y,r])=>disc(moonX+x,moonY+y,r,'#eddcff'));

    function cloud(x,y,width) {
      for(let i=0;i<width;i+=3) {
        const depth=Math.max(1,Math.round(Math.sin(Math.PI*i/width)*4+rand(3)));
        rect(x+i,y-depth,3,depth,'#8357c8');
        rect(x+i,y-depth,3,1,'#bd8de3');
      }
      rect(x-6,y,width+18,1,'#b77bdb');
      rect(x+4,y+2,width-1,1,'#985ec1');
    }
    cloud(moonX-15,moonY+12,37);
    cloud(cx-112,cy+4,29);
    cloud(cx+33,cy+8,27);
    // Three jagged ridges with highlighted edges and distant lighted towers.
    for (const [base,amp,ink,edge] of [[45,25,'#6741ad','#ab70dc'],[32,19,'#462887','#7944bb'],[17,17,'#291959','#52349a']]) {
      let y=base,goal=base+rand(amp);
      for(let x=0;x<w;x+=2){
        if(Math.abs(goal-y)<2) goal=base+rand(amp);
        const up=goal>y;
        y += (up?1:-1)*(1+rand(2));
        rect(x,h-y,2,y,ink);
        if(up)rect(x,h-y,2,1,edge);
        if(!rand(10)) {
          const ht=rand(17)+2,ww=rand(5)+3;
          rect(x,h-y-ht,ww,ht+5,ink);
          rect(x,h-y-ht,ww,1,edge);
          if(!rand(3))rect(x+1,h-y-ht-5,1,5,ink);
          for(let k=2;k<ht;k+=3) if(!rand(2))rect(x+1,h-y-ht+k,1,1,'#cf96ee');
        }
      }
    }
    const ledge=h-32;
    function platform(x,y,len){
      rect(x-2,y-2,len+4,h-y+2,'#140e33');
      rect(x,y,len,h-y,'#100e25');
      for(let col=0;col<len;col+=12) for(let row=3;row<h-y;row+=12) {
        const fill=['#2a2053','#30245e','#251c4a'][rand(3)];
        rect(x+col,y+row,11,11,fill);
        rect(x+col+2,y+row+2,8,8,'#181331');
        rect(x+col+3,y+row+3,7,7,'#21193e');
      }
      rect(x,y,len,2,'#ecdfff');rect(x,y+2,len,2,'#a987ff');
      rect(x,y,1,h-y,'#b192ff');rect(x+len-1,y,1,h-y,'#b192ff');
      for(let k=1;k<len-2;k+=3)rect(x+k,y+4,3,rand(4),'#6c46c4');
      for(let i=0;i<len/4;i++)rect(x+rand(len-2),y+2,2,1,'#d5baff');
    }
    function spike(x,y){
      for(let k=14;k>=0;k--){
        const b=Math.floor(k/2);
        rect(x-b-1,y-16+k,2*b+3,2,'#160d34');
        rect(x-b,y-15+k,2*b+1,1,'#e5d7ff');
        if(b>=2)rect(x-b+2,y-15+k,b*2-3,1,'#221449');
        if(b>=3)rect(x-b+2,y-15+k,b-2,1,'#6545ac');
      }
    }
    const left=cx-95,right=cx+23;
    platform(left,ledge,60);
    platform(right,ledge,84);
    platform(right+122,ledge-13,60);
    platform(left-80,ledge+18,48);
    spike(right+16,ledge);spike(right+34,ledge);
    // Floating faceted crystal.
    function gem(x,y) {
      glow(x,y,16,'#7ce9ff77');
      for(let k=-9;k<=9;k++){
        const d=Math.round((9-Math.abs(k))*.68);
        rect(x-d-1,y+k,d*2+3,1,'#181339');
        rect(x-d,y+k,d*2+1,1,'#a4faff');
        if(d>1)rect(x-d+1,y+k,d*2-1,1,k<0?'#45e4ff':'#207fdf');
        if(d>2)rect(x,y+k,d,1,k<0?'#2ba5ed':'#3cd8fb');
      }
      star(x-4,y-5,2,'#fff');
    }
    gem(mobile ? Math.min(cx+49,moonX-19) : cx+55,ledge-39);
    // A trail of square particles follows the jump arc.
    for(let i=0;i<61;i++){
      const d=17+rand(61),px=cx-d,py=cy+Math.round(d*d*.005)+rand(15)-6;
      rect(px,py,1+rand(3),1+rand(2),['#d6c1ff','#b27af9','#8c60ee','#ffe6ff'][rand(4)]);
    }
    glow(cx,cy,40,'#b58affaa');
    // Draw the tilted cube on the pixel grid, including the bevel and face.
    const size=mobile?15:18,angle=.32;
    const sin=Math.sin(angle),cos=Math.cos(angle);
    for(let y=-27;y<=27;y++)for(let x=-27;x<=27;x++){
      const u=Math.round((x*cos+y*sin)*18/size),v=Math.round((y*cos-x*sin)*18/size);
      const d=Math.max(Math.abs(u),Math.abs(v));
      if(d>18)continue;
      let col=d>=17?'#140d30':d>=15?'#f6edff':d===14?'#35205d':v<-10?'#e2cfff':u>10?'#7c49e4':v>10?'#6235c1':u<-10?'#d0b4ff':v<0?'#bf96ff':'#a576ff';
      const a=Math.abs(u);
      if((a>=5&&a<=8&&v>=-7&&v<=-1)||(a<=6&&v>=6&&v<=8)||(a>=6&&a<=9&&v>=3&&v<=6))col='#211237';
      if(a>=6&&a<=7&&v===-6)col='#fff';
      rect(cx+x,cy+y,1,1,col);
    }
    star(cx+25,cy-13,2,'#ffedff');
    star(cx-22,cy+13,2,'#ffedff');
    if(mobile){
      rect(0,0,w,h,gradient(0,0,0,h,[[0,'#10101b'],[.4,'#16122b'],[.62,'#16122b00']]));
    }else{
      rect(0,0,w,h,gradient(0,0,cx,0,[[0,'#10101c'],[.28,'#11101ffb'],[.48,'#141125ed'],[.67,'#16112ca8'],[.9,'#1a113400']]));
    }
    rect(0,h-15,w,15,gradient(0,h-15,0,h,[[0,'#0e0e1600'],[1,'#0e0e16aa']]));
  }
  paint();
  new ResizeObserver(paint).observe(canvas);
})();
