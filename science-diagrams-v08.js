// Original interactive science diagrams; canvas renders labeled scientific models.
const diagramLessons={"植物運輸構造":["plant","植物的運輸路線",["全部","木質部","韌皮部"],["藍線：根吸收的水與礦物質向上。橙線：成熟葉製造的養分輸送到芽、根等需要處。","根毛吸水 → 木質部 → 莖 → 葉；水可由氣孔散失。","成熟葉是來源；幼芽、根等是使用或儲存處。韌皮部不一定向下。"]],"植物物質運輸":["plant","水與養分怎麼走？",["全部","蒸散作用","養分運輸"],["藍色水路向上，橙色養分由葉向芽及根。","葉片氣孔散失水分，有助於水沿木質部上升；氣孔關閉通常減少蒸散。","環剝韌皮部會阻礙養分向根運輸，木質部短期仍可輸水。"]],"細胞構造":["cell","動植物細胞比較",["全部","細胞核與粒線體","植物特有"],["兩種細胞都有細胞膜、細胞核（典型細胞）與粒線體。","細胞核含遺傳資訊；粒線體參與呼吸作用。","植物有細胞壁、大液泡，綠色部分才常見葉綠體。"]],"光合作用":["photo","葉片的能量與物質交換",["全部","光合作用","呼吸作用"],["有光時光合作用利用水、二氧化碳製糖並放氧；呼吸作用日夜皆可能發生。","光能、水、CO₂ → 有機養分、O₂（葉綠體）。","有氧呼吸利用有機養分與氧氣，釋放能量，產生水與二氧化碳。"]],"人體循環":["heart","心臟的兩條循環路徑",["全部","肺循環","體循環"],["藍色為含氧量較低的血；紅色為較高。箭頭表示血液方向。","右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房。","左心室 → 主動脈 → 全身 → 大靜脈 → 右心房。"]],"人體消化":["digest","食物在消化道中的旅程",["全部","消化","吸收"],["食物沿消化管移動；肝、胰等消化腺的分泌物進入小腸。","口腔開始消化澱粉，胃開始消化蛋白質，小腸完成大部分消化。","小腸絨毛有助吸收養分，大腸吸收剩餘水分。膽汁只乳化脂質。"]],"呼吸與氣體":["breath","橫膈與胸腔如何改變？",["全部","吸氣","呼氣"],["比較胸腔大小及空氣方向。","橫膈收縮下降、胸腔增大，肺內壓下降，空氣進入。","橫膈舒張上升、胸腔縮小，肺內壓上升，空氣排出。"]],"神經系統":["nerve","縮手反射與痛覺路徑",["全部","反射","感覺"],["橙色為反射路徑；藍色訊息到大腦形成痛覺。","受器 → 感覺神經 → 脊髓 → 運動神經 → 肌肉。","訊息由脊髓傳至大腦形成痛覺；縮手可以先發生。"]],"排泄與水分":["kidney","尿素從哪裡來、尿液去哪裡？",["全部","尿素","尿液"],["肝形成尿素，血運至腎；腎形成的尿經輸尿管到膀胱。","尿素由肝臟形成，經血液運到腎臟排除。","腎臟 → 輸尿管 → 膀胱 → 尿道。"]],"血糖恆定":["glucose","餐後血糖與負回饋",["全部","飯後","空腹"],["曲線示意，非實測：飯後血糖先升後降，空腹下降時升糖素可使血糖回升。","胰島素促進攝取葡萄糖和儲存肝醣，使血糖降低。","升糖素促進肝醣分解，血糖回升。"]],"細胞分裂":["division","有絲分裂和減數分裂",["全部","有絲分裂","減數分裂"],["以2n＝4的示意細胞比較套數；有絲分裂維持，減數分裂減半。","一個2n母細胞分裂成兩個2n子細胞。","減數分裂經兩次分裂，形成n細胞；受精可恢復2n。"]],"開花植物生殖":["flower","從授粉到果實與種子",["全部","授粉","受精後"],["花粉到柱頭是授粉；受精之後胚珠成種子、子房成為果實。","花藥釋出花粉，傳至柱頭。","花粉管到胚珠；一般胚珠形成種子，子房發育為果實。"]],"能量流動與物質循環":["food","食物鏈與能量塔",["全部","能量","物質"],["箭頭指能量流向；越高階層可用總能量通常越少。","草→兔→鷹。示意以每層10%傳遞，非所有情況固定。","分解者將有機物分解，碳、水等物質可循環；能量不能循環。"]],"聲音三要素":["wave","看波形判斷音調與響度",["全部","音調","響度"],["比較相同時間內的波數和振幅。","頻率越高，音調越高；橫軸為時間。","相同條件下振幅越大，通常響度越大。"]],"反射與平面鏡":["reflect","反射角與鏡面成像",["全部","反射定律","平面鏡"],["法線垂直鏡面；入射角等於反射角。鏡中像在鏡後對稱位置。","角度從法線算，不是從鏡面算。","像與物等大、正立、物距等於像距，不能投到屏幕。"]],"熱的傳播":["heat","三種熱傳播方式",["全部","傳導","對流","輻射"],["接觸傳導、流體對流、輻射不必有介質。","熱沿金屬匙由熱端傳往冷端。","熱水密度較小上升，較冷的水下降。","太陽光與熱輻射可穿過真空。"]],"元素的探索":["atom","原子與離子的構造",["全部","中性原子","陽離子"],["Na原子與Na⁺都有11個質子，失去電子才帶正電。","質子11、電子11，淨電荷為0。","質子11、電子10，失去1個電子，淨電荷+1。"]],"反應速率":["rate","速率看斜率，不看最後高度",["全部","初期速率","總產量"],["同量反應物、足量另一反應物：粉末反應較快，但完全反應總產量相同。","初期曲線較陡表示反應較快。","最後平臺高度相同，代表產量相同。"]],"水溶液酸鹼性":["ph","酸鹼刻度與指示劑",["全部","酸性","鹼性"],["常溫pH 7為中性；越小越酸，越大越鹼。","酸使藍石蕊變紅；酚酞通常無色。","鹼使紅石蕊變藍；酚酞在適當鹼性範圍呈粉紅。"]],"浮力":["float","三種浮沉狀態與受力",["全部","漂浮或懸浮","沉底"],["藍箭頭浮力向上，棕箭頭重量向下；沉底還需支持力。","靜止漂浮或懸浮時，浮力等於重量。","沉底靜止時，重量等於浮力與支持力的合力。"]],"槓桿原理與簡單機械":["lever","支點、力臂與力矩",["全部","力矩"],["20N × 30cm = 40N × 15cm，兩側力矩相等。","力臂是支點到力的作用線之垂直距離；長施力臂可省力。"]],"電流與電壓":["circuit","串聯與並聯電路",["全部","串聯","並聯"],["串聯同電流；並聯兩支路同電壓。電流表串聯，電壓表並聯。","兩燈同一路徑，電流相同；各段電壓相加。","支路端點同一對，電壓相同；總電流是支路電流和。"]],"電阻與歐姆定律":["ohm","電壓、電流與電阻的圖線",["全部","6Ω","3Ω"],["固定溫度下 V=IR。橫軸I、縱軸V，斜率即電阻。","同6V下6Ω電流1A，斜率較大。","同6V下3Ω電流2A，斜率較小。"]],"電磁感應":["magnet","磁鐵和線圈的相對運動",["全部","移動","靜止"],["移動磁鐵可改變穿過線圈的磁場；閉路可感應電流。","磁鐵接近或離開線圈，通常感應電流方向相反。","磁場維持不變時，無持續感應電流。"]],"物質進出細胞":["osmosis","水分跨膜移動",["全部","稀溶液外側","濃溶液外側"],["植物細胞在稀溶液中吸水膨脹，濃溶液中失水，可能質壁分離。","水淨移入，液泡變大；細胞壁限制膨脹。","水淨移出，細胞膜可能離開細胞壁。"]],"酵素":["enzyme","溫度與酵素活性",["全部","低溫","高溫"],["圖為概念示意，最佳溫度因酵素種類而異。","低溫通常使反應慢，恢復適溫後可恢復活性。","過高溫可能破壞酵素構造，冷卻不一定恢復。"]],"密度":["density","質量－體積圖怎麼看",["全部","甲物質","乙物質"],["橫軸體積、縱軸質量，斜率為密度。","甲：20cm³、60g，密度3g/cm³。","乙：20cm³、40g，密度2g/cm³。"]],"熱量與比熱":["specific","相同質量與熱源的升溫圖",["全部","比熱小","比熱大"],["初溫、質量與加熱功率相同，忽略散熱；斜率越陡，升溫越快，比熱越小。","同樣吸熱，甲升溫較多，代表比熱小。","乙升溫較少，代表比熱大。"]],"加速度與等加速度運動":["velocity","速度－時間圖的斜率和面積",["全部","斜率","面積"],["由2m/s等加速度增至10m/s，共4秒。","加速度＝(10−2)÷4＝2m/s²。","位移＝梯形面積＝(2＋10)÷2×4＝24m。"]],"酸鹼中和":["neutral","中和時哪些離子消失？",["全部","中和","旁觀離子"],["以等量鹽酸和氫氧化鈉為例，H⁺與OH⁻形成水；Na⁺、Cl⁻通常留於溶液。","相同反應量的H⁺和OH⁻消耗，形成水。","Na⁺與Cl⁻並未消失；濃度需考量混合後體積。"]],"電流磁效應":["electromagnet","電流方向和磁場方向",["全部","電流向上","電流反向"],["直導線磁場繞導線成同心圓；拇指指傳統電流方向，四指彎曲方向是磁場。","從導線上端往下看，電流朝觀察者，磁場為逆時針。","從同一方向看，電流背離觀察者，磁場為順時針。"]]};
function vizMarkup(topic){
 const d=diagramLessons[topic];if(!d)return '';
 return '<section class="review-block picture-lesson"><div class="review-section-heading"><h3>'+esc(d[1])+'</h3></div><div class="diagram-stage"><canvas id="science-picture" width="1520" height="860" role="img" aria-label="'+esc(d[3][0])+'">'+esc(d[3][0])+'</canvas></div><div class="picture-controls" role="group" aria-label="切換圖解">'+d[2].map((t,k)=>'<button class="picture-tab" type="button" data-picture="'+k+'" aria-pressed="'+(k===0)+'">'+esc(t)+'</button>').join('')+'</div><div class="picture-caption" id="picture-caption" aria-live="polite">'+esc(d[3][0])+'</div></section>';
}
// Shared diagram primitives: the shaft ends before the filled arrowhead.
function scienceArrow(ctx,points,color,w=5){
 if(color==='transparent'||points.length<2)return;
 const a=points.at(-2),b=points.at(-1),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(!len)return;
 const ux=dx/len,uy=dy/len,h=Math.min(len*.85,Math.max(19,w*3.4)),half=Math.min(h*.59,Math.max(10,w*1.75)),base=[b[0]-ux*h,b[1]-uy*h];
 ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=w;ctx.lineCap='butt';ctx.lineJoin='round';ctx.setLineDash([]);ctx.beginPath();
 points.slice(0,-1).forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.lineTo(base[0]+ux,base[1]+uy);ctx.stroke();
 ctx.beginPath();ctx.moveTo(...b);ctx.lineTo(base[0]-uy*half,base[1]+ux*half);ctx.lineTo(base[0]+uy*half,base[1]-ux*half);ctx.closePath();ctx.fill();ctx.restore();
}
// Defer labels until shapes are complete, reserve their measured bounds, and avoid collisions.
function scienceLabelLayer(ctx,canvas,W,H){
 const entries=[],used=[];const intersects=(a,b)=>a.x<b.x+b.w+4&&a.x+a.w+4>b.x&&a.y<b.y+b.h+4&&a.y+a.h+4>b.y;
 const api={offset:0,text(t,x,y,size=21,color='#3d4a3b',align='center',bold=false,box=null){
  if(color==='transparent')return;entries.push({t:String(t),x:x+api.offset,y,size,color,align,bold,box});
 },finish(){
  const moved=[];let overlaps=0,clipped=0;const mobile=window.innerWidth<=650&&canvas.getBoundingClientRect().width>0,scale=canvas.getBoundingClientRect().width/W;
  for(const e of entries){
   const direct=mobile&&(canvas.dataset.diagramKind==='photo'||/^(?:[0-9]+|[+-−×•NG]|H⁺|OH⁻|Na⁺|Cl⁻|i|r)$/.test(e.t));const font=(e.bold?'700 ':'500 ')+Math.max(e.size,direct?14/scale:0)+'px system-ui,sans-serif';ctx.font=font;
   const tw=ctx.measureText(e.t).width,w=e.box?Math.max(e.box.w||0,tw+22):tw+4,h=e.box?Math.max(36,direct?14/scale+5:e.size+14):Math.max(e.size,direct?14/scale:0)+6;
   const left=e.align==='left'?e.x:e.align==='right'?e.x-w:e.x-w/2;
   const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
   const start={x:clamp(left,5,W-w-5),y:clamp(e.y-h/2,5,H-h-5),w,h};
   let pos=null;
   for(let r=0;r<=180&&!pos;r+=6){for(let i=0;i<(r?24:1);i++){const a=i*Math.PI/12,b={x:clamp(start.x+r*Math.cos(a),5,W-w-5),y:clamp(start.y+r*Math.sin(a),5,H-h-5),w,h};if(used.every(u=>!intersects(b,u))){pos=b;break}}}
   if(!pos){pos=start;overlaps++}if(pos.x<0||pos.y<0||pos.x+w>W||pos.y+h>H)clipped++;
   used.push(pos);const x=e.align==='left'?pos.x+2:e.align==='right'?pos.x+w-2:pos.x+w/2,y=pos.y+h/2;
   moved.push({e,x,y,pos,font,direct,distance:Math.hypot(x-e.x,y-e.y)});
  }
  const small=window.innerWidth<=650&&canvas.getBoundingClientRect().width>0;canvas._scienceDirectBounds=moved.filter(x=>x.direct).map(({pos})=>pos);
  for(const {e,x,y,pos,font,direct,distance} of moved){
   if(small&&!direct&&typeof p1CanvasText==='function'&&p1CanvasText(ctx,canvas,e.t,x,y,e.size,e.color,e.align))continue;
   if(e.box&&distance>20){ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(x,y);ctx.strokeStyle=e.color;ctx.lineWidth=1.5;ctx.stroke()}
   if(e.box){ctx.beginPath();ctx.roundRect(pos.x,pos.y,pos.w,pos.h,10);ctx.fillStyle=e.box.fill;ctx.fill();ctx.strokeStyle='#c7c3b4';ctx.lineWidth=1.5;ctx.stroke()}
   ctx.font=font;ctx.fillStyle=e.color;ctx.textAlign=e.align;ctx.textBaseline='alphabetic';const m=ctx.measureText(e.t);ctx.fillText(e.t,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
  }
  canvas.dataset.labelAudit=JSON.stringify({count:entries.length,overlaps,clipped,moved:moved.filter(x=>x.distance>20).map(x=>x.e.t)});
 }};return api;
}
function paintScience(topic,mode=0){
 const d=diagramLessons[topic],can=document.getElementById('science-picture');if(!d||!can)return;
 const ctx=can.getContext('2d');if(!ctx)return;
 const W=760,H=430;ctx.setTransform(2,0,0,2,0,0);if(typeof p1CanvasStart==='function')p1CanvasStart(can,W,H);ctx.clearRect(0,0,W,H);
 const ink='#3d4a3b',green='#63885b',blue='#367caa',orange='#b66e36',red='#b64f4d',pale='#f9f3e5',sand='#e5d0aa',gray='#b0b0a2',purple='#8273a4';
 const fade=(color,id)=>mode===0||mode===id?color:'transparent';
 can.dataset.diagramKind=d[0];const labels=scienceLabelLayer(ctx,can,W,H);
 function text(...args){if(args[0])labels.text(...args)}
 function line(points,col=ink,w=3,dash=[]){if(col==='transparent')return;ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.setLineDash([]);}
 function arrow(points,col=blue,w=5){scienceArrow(ctx,points,col,w)}
 function shift(dx,fn){ctx.save();ctx.translate(dx,0);labels.offset+=dx;fn();labels.offset-=dx;ctx.restore();}
 function rect(x,y,w,h,fill,stroke=ink,r=14){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
 function oval(x,y,rx,ry,fill,stroke=ink,angle=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
 function leaf(x,y,len,angle){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(len*.25,-len*.48,len*.8,-len*.42,len,0);ctx.bezierCurveTo(len*.75,len*.42,len*.25,len*.45,0,0);ctx.fillStyle='#83aa65';ctx.fill();ctx.strokeStyle='#507851';ctx.lineWidth=2;ctx.stroke();line([[3,0],[len-5,0]],'#55764e',2);ctx.restore()}
 function label(t,x,y,fill='#fffdf7',col=ink,w=null){labels.text(t,x,y,18,col,'center',true,{fill,w});}
 function axes(x,y,w,h,xlab,ylab){arrow([[x,y],[x+w,y]],ink,3);arrow([[x,y],[x,y-h]],ink,3);text(xlab,x+w-4,y+25,17,ink,'right');text(ylab,x-4,30,17,ink,'left')}
 function panel(x,y,w,h,title){rect(x,y,w,h,'#fffdf7','#dbcdb6',16);text(title,x+w/2,y+26,20,ink,'center',true);}
 function node(t,x,y,w=150,col='#e9efdf'){rect(x-w/2,y-24,w,48,col,'#bfcab4',12);text(t,x,y,19,ink,'center',true)}
 function curve(points,col,w=5){if(col==='transparent')return;ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++){const next=points[i],prev=points[i-1];ctx.quadraticCurveTo(prev[0],prev[1],(prev[0]+next[0])/2,(prev[1]+next[1])/2)}ctx.lineTo(...points.at(-1));ctx.stroke()}
 ctx.fillStyle='#faf5e9';ctx.fillRect(0,0,W,H);
 switch(d[0]){
 case 'plant':{
   rect(23,291,714,114,'#e8d6b7',null,14);text('土壤',42,313,16,'#80684a','left');for(let i=0;i<30;i++){const x=39+(i*93)%680,y=315+(i*29)%78;oval(x,y,3,2,'#b79a74',null)}
   line([[380,302],[380,87]],'#7f9d5d',26);line([[380,170],[293,136]],'#709554',12);line([[380,225],[481,180]],'#709554',12);
   leaf(292,137,124,3.40);leaf(481,180,128,-.27);leaf(380,90,76,-1.35);leaf(380,107,72,-2.16);
   [[380,304,312,354,260,379],[380,305,421,342,471,377],[377,305,376,391],[381,310,437,316,498,353],[380,312,332,318,290,337]].forEach(p=>line([[p[0],p[1]],[p[2],p[3]],...(p.length>4?[[p[4],p[5]]]:[])],'#997451',5));
   for(let i=0;i<9;i++)line([[294+i*10,340+(i%3)*7],[283+i*10,352+(i%3)*7]],'#aa8963',2);
   const b=fade(blue,1),o=fade(orange,2);arrow([[265,380],[314,354],[368,302],[368,225],[368,105]],b,7);arrow([[368,171],[295,137],[203,112]],b,6);arrow([[368,219],[476,179],[551,160]],b,6);
   arrow([[550,179],[484,192],[393,228],[393,312],[421,345],[469,378]],o,7);arrow([[393,225],[393,120],[397,62]],o,7);arrow([[203,129],[294,152],[393,195]],o,5);
   for(let n=0;n<3;n++)arrow([[505+n*28,145],[505+n*28,105]],b,3);
   label('水分散失',571,72,'#e8f1f5',b,120);line([[563,90],[548,105]],b,2);
   label('木質部',151,230,'#e8f1f5',b,115);line([[208,230],[368,230]],b,2,[6,5]);
   label('韌皮部',608,264,'#fff0de',o,115);line([[550,264],[393,264]],o,2,[6,5]);
   label('成熟葉（製糖）',138,57,'#eaf1dd',ink,166);line([[190,75],[216,107]],green,2);
   label('根毛吸水',151,365,'#fff9ed',b,132);arrow([[217,366],[265,367]],b,3);
   label('根／儲存處',604,367,'#fff4e2',o,156);line([[526,367],[477,377]],o,2);
   text('芽（生長處）',396,22,18,ink);
   break;}
 case 'cell':{
   panel(28,30,338,365,'植物細胞');panel(394,30,338,365,'動物細胞');
   rect(63,82,270,270,'#c7deaa',fade(green,2),30);rect(77,96,242,242,'#edf3d8',green,29);
   oval(190,222,78,77,'#cce7e5',fade(blue,2));text('大液泡',190,222,18,blue);
   oval(117,148,27,24,'#bcb0d8',fade(purple,1));text('核',117,148,19,ink);
   [[103,279],[289,164],[278,286]].forEach(([x,y])=>{oval(x,y,23,13,'#8ebf67',fade(green,2),-.4);line([[x-10,y],[x+10,y]],green,2);});
   oval(245,122,28,12,'#edbd89',fade(orange,1),.2);
   oval(562,216,132,128,'#f2d9bf',green);oval(535,203,42,37,'#bcb0d8',fade(purple,1));text('細胞核',535,203,17,ink);
   [[615,150],[604,268],[489,288]].forEach(([x,y])=>{oval(x,y,30,13,'#edbd89',fade(orange,1),-.3);line([[x-15,y],[x+15,y]],orange,2)});
   text('細胞壁',105,371,18,fade(green,2));text('葉綠體',224,371,18,fade(green,2));text('粒線體',563,369,18,fade(orange,1));
   break;}
 case 'photo':{
   // Different processes are separate diagrams, never gray ghost labels.
   function process(kind,y,h){
     const photo=kind===1,c=photo?'#376e48':'#744c8b',fill=photo?'#e8f1dd':'#f1e5f2';
     rect(20,y,720,h,fill,null,18);text(photo?'光合作用｜儲存能量':'呼吸作用｜釋放能量',380,y+24,22,c,'center',true);
     const cy=y+h*.57;
     if(photo){oval(380,cy,82,39,'#a8c784',c);for(let i=0;i<3;i++)line([[346,cy-19+i*17],[414,cy-19+i*17]],'#5b834a',3);}
     else{oval(380,cy,82,39,'#e2c9e6',c);for(let i=0;i<4;i++)line([[330+i*26,cy-21],[341+i*26,cy+18]],c,3);}
     const inputs=photo?['光能','二氧化碳','水']:['有機養分','氧氣'];
     const outputs=photo?['有機養分','氧氣']:['能量釋放','二氧化碳','水'];
     const spread=(arr)=>arr.map((t,i)=>[t,cy+(i-(arr.length-1)/2)*47]);
     for(const [t,yy] of spread(inputs)){label(t,105,yy,'#fffdf7',c,144);arrow([[206,yy],[290,cy+(yy-cy)*.45]],c,5)}
     for(const [t,yy] of spread(outputs)){arrow([[470,cy+(yy-cy)*.45],[550,yy]],c,5);label(t,650,yy,'#fffdf7',c,150)}
     text(photo?'葉綠體':'粒線體',380,cy+58,18,c,'center',true);
   }
   if(mode===0){process(1,8,203);process(2,219,203)}else process(mode,43,344);
   break;}
 case 'heart':{
   rect(26,12,708,385,'#fffdf7','#dbcdb6',16);text(mode===1?'肺循環':mode===2?'體循環':'肺循環（上）／體循環（下）',380,30,20,ink,'center',true);
   const b=fade(blue,1), r=fade(red,1),br=fade(blue,2),rr=fade(red,2);
   oval(358,91,34,48,'#e4c1ae',red,-.4);oval(425,91,34,48,'#e4c1ae',red,.4);text('肺',391,89,22);
   rect(283,166,205,135,'#f4d6cb','#895d59',26);line([[385,168],[385,300]],'#a56e65',3);line([[284,225],[488,225]],'#a56e65',3);
   text('右心房',332,196,18,blue);text('右心室',332,263,18,blue);text('左心房',438,196,18,red);text('左心室',438,263,18,red);
   arrow([[368,213],[368,243]],blue,4);arrow([[403,213],[403,243]],red,4);
   arrow([[283,281],[245,281],[245,261],[245,89],[324,89]],b,6);label('肺動脈',159,99,'#e8f1f5',b,126);
   arrow([[460,90],[530,90],[530,179],[489,179]],r,6);label('肺靜脈',617,98,'#f9e4df',r,126);
   node('全身組織',383,349,165,'#e7ebd5');
   arrow([[489,281],[566,281],[566,263],[566,349],[470,349]],rr,6);label('主動脈',625,260,'#f9e4df',rr,126);
   arrow([[298,349],[207,349],[207,179],[283,179]],br,6);label('大靜脈',125,265,'#e8f1f5',br,126);
   break;}
 case 'digest':{
   oval(355,58,29,19,'#d99e84','#aa6d58');line([[355,77],[355,151]],'#cf9e82',18);
   oval(394,174,62,37,'#e0ae87','#b07e62',.35);oval(278,143,65,33,'#ba785b','#895944',-.20);oval(298,174,12,23,'#8fa665',green);
   line([[300,180],[321,221],[368,219]],green,4);oval(368,218,64,15,'#e4bf82','#b99b61');
   rect(279,242,180,137,'#e7b996','#b88464',27);rect(301,265,136,91,'#f8e4c6',null,20);
   for(let i=0;i<4;i++){let y=279+i*21;line([[315,y],[423,y],[423,y+9],[320,y+9]],'#bc8e64',7)}
   line([[367,218],[369,241]],'#cd9672',14);line([[369,378],[369,403]],'#c89572',14);
   [['口腔',355,57,165,58],['食道',355,112,165,112],['肝／膽囊',277,145,151,168],['胃',445,179,590,166],['胰臟',405,217,590,218],['小腸',394,300,590,295],['大腸',452,340,590,347]].forEach(([t,x,y,lx,ly])=>{if(mode===2&&!['小腸','大腸'].includes(t)||mode===1&&t==='大腸')return;line([[x,y],[lx<380?lx+65:lx-65,ly]],t==='小腸'||t==='大腸'?green:orange,2);label(t,lx,ly,'#fffdf6',ink,125)});
   break;}
 case 'breath':{
   for(let k=0;k<2;k++){if(mode&&mode!==k+1)continue;let x=mode?211:28+k*367,y=38;const active=fade(blue,k+1);panel(x,y,338,350,k===0?'吸氣：胸腔變大':'呼氣：胸腔變小');
   rect(x+65,y+68,208,230,'#e9d3bc','#b8a287',70);
   oval(x+129,y+166,k?40:48,k?70:91,'#e1a79e','#b98179',-.12);oval(x+209,y+166,k?40:48,k?70:91,'#e1a79e','#b98179',.12);line([[x+169,y+50],[x+169,y+124],[x+131,y+146]],'#bc8a79',10);line([[x+169,y+124],[x+210,y+146]],'#bc8a79',10);
   curve([[x+76,y+265],[x+169,y+(k?207:285)],[x+262,y+265]],active,6);
   arrow(k?[[x+169,y+124],[x+169,y+47]]:[[x+169,y+47],[x+169,y+124]],active,6);
   arrow(k?[[x+290,y+278],[x+290,y+231]]:[[x+290,y+231],[x+290,y+278]],active,4);
   text(k?'橫膈上升':'橫膈下降',x+169,y+317,20,active);}
   break;}
 case 'nerve':{
   node('皮膚受器',117,105,154,'#f3d6c4');node('脊髓',375,180,132,'#e5dff0');node('肌肉',124,300,142,'#f3d6c4');node('大腦',624,89,130,'#d6e6ef');
   const o=fade(orange,1),b=fade(blue,2);arrow([[193,105],[275,105],[322,161]],mode===2?blue:orange,6);text('感覺神經',250,83,19,mode===2?blue:orange);
   arrow([[320,197],[252,298],[197,298]],o,6);text('運動神經',268,321,19,o);
   arrow([[440,165],[511,93],[555,93]],b,6);text('形成痛覺',509,65,19,b);
   rect(382,270,303,95,'#f0eadc','#dbd0b9',14);text('縮手反射可先於痛覺',533,302,20,ink);text('訊息仍會傳往大腦',533,336,18,ink);break;}
 case 'kidney':{
   oval(143,128,75,36,'#b9795a','#88573d',-.18);text('肝臟',143,128,21,'#fffaf1');
   oval(335,165,45,62,'#b9796b','#87594e',.3);oval(440,165,45,62,'#b9796b','#87594e',-.3);text('腎臟',388,86,24);
   oval(390,328,46,38,'#e5b787','#b98966');
   arrow([[219,129],[291,129],[310,155]],fade(orange,1),6);label('血液運送尿素',246,79,'#fff0de',fade(orange,1),166);
   arrow([[338,218],[344,279],[374,309]],fade(blue,2),6);arrow([[443,218],[433,279],[404,309]],fade(blue,2),6);arrow([[390,365],[390,406]],fade(blue,2),6);
   label('輸尿管',560,264,'#e8f1f5',fade(blue,2),120);line([[500,264],[435,264]],fade(blue,2),2);label('膀胱',556,329,'#fff0de',fade(ink,2),109);line([[500,329],[437,329]],fade(ink,2),2);label('尿道',514,393,'#e8f1f5',fade(blue,2),105);line([[462,393],[390,393]],fade(blue,2),2);break;}
 case 'glucose':{
   axes(93,345,592,245,'時間','血糖');line([[93,256],[670,256]],gray,2,[7,6]);text('正常範圍示意',680,239,17,ink,'right');
   curve([[98,256],[160,256],[200,132],[268,110],[320,160],[375,235],[430,256]],fade(red,1),6);
   curve([[430,256],[490,291],[530,300],[585,278],[640,256]],fade(blue,2),6);
   label('進食',158,319,'#fff0de',fade(orange,1));label('胰島素↑',322,103,'#f9e4df',fade(red,1),128);label('升糖素↑',557,323,'#e8f1f5',fade(blue,2),128);
   text('概念圖：非實際測量數據',379,399,16,ink);break;}
 case 'division':{
   function chrom(x,y,n){oval(x,y,29,29,'#f3e8d5','#b9a98d');for(let k=0;k<n;k++){let xx=x+(k%2?9:-9),yy=y+(Math.floor(k/2)-.5)*(n===4?17:0);line([[xx-4,yy-5],[xx+4,yy+5]],k%2?purple:green,3);line([[xx+4,yy-5],[xx-4,yy+5]],k%2?purple:green,3)}}
   for(let side=0;side<2;side++){if(mode&&mode!==side+1)continue;let x=mode?207:side*364+25;panel(x,25,345,380,side?'減數分裂':'有絲分裂');chrom(x+172,105,4);text('2n = 4',x+172,146,17);const col=fade(green,side+1);arrow([[x+172,153],[x+172,178],[x+90,215]],col,4);arrow([[x+172,178],[x+255,215]],col,4);chrom(x+90,242,side?2:4);chrom(x+255,242,side?2:4);
   if(side){[90,255].forEach(xx=>{arrow([[x+xx,272],[x+xx-34,319]],col,3);arrow([[x+xx,272],[x+xx+34,319]],col,3);chrom(x+xx-34,355,2);chrom(x+xx+34,355,2)});text('4個 n 細胞',x+172,390,18)}else{text('2個 2n 細胞',x+172,302,19);text('染色體套數維持',x+172,349,18,green);}}
   break;}
 case 'flower':{
   line([[374,345],[374,220]],green,21);oval(375,235,54,56,'#b4cd86',green);
   for(let i=0;i<5;i++){let a=(i*2*Math.PI/5)-Math.PI/2;oval(375+Math.cos(a)*87,160+Math.sin(a)*72,68,31,'#efc0aa','#c88b78',a)}
   line([[375,218],[375,110]],green,14);oval(375,106,27,12,'#9bb46e',green);
   [303,447].forEach(x=>{line([[x,217],[x,149]],'#bd9863',7);oval(x,143,25,12,'#d8a946','#b48736')});
   for(let i=0;i<5;i++)oval(303+22*i,122-(i%2)*10,4,4,'#c7963e',null);
   arrow([[303,124],[340,97],[364,105]],fade(orange,1),4);
   oval(375,238,19,26,'#f0e3ac','#a98e51');arrow([[375,117],[375,222]],fade(blue,2),4);
   if(mode!==2){label('花藥',134,144,'#fff0de',orange);line([[180,144],[277,144]],orange,2);label('柱頭',610,106,'#edf0dd',green);line([[565,106],[402,106]],green,2)}if(mode!==1){label('子房 → 果實',605,233,'#edf0dd',green,170);line([[520,233],[430,233]],green,2);label('胚珠 → 種子',163,269,'#fff0de',orange,170);line([[248,269],[357,241]],orange,2)};break;}
 case 'food':{
   if(mode!==2){const widths=[mode?520:290,mode?335:200,mode?165:110],cx=mode?380:190;['草：1000','兔：100','鷹：10'].forEach((t,k)=>{const y=300-k*91;rect(cx-widths[k]/2,y,widths[k],62,['#c6dba9','#e4d3ab','#edbba4'][k],null,9);text(t,cx,y+31,20,ink,'center',true)});arrow([[cx,300],[cx,273]],orange,4);arrow([[cx,209],[cx,182]],orange,4);text('能量逐層減少',cx,49,22,ink);text('單位：示意能量值',cx,394,16,ink)}
   if(mode!==1){const cx=mode?380:550;const c=purple;node('生產者',cx,85,142,'#e5edd7');node('消費者',cx+112,215,142,'#fae3d4');node('分解者',cx,345,142,'#eee5f3');node('環境物質',cx-112,215,142,'#e1edf2');arrow([[cx+65,105],[cx+108,185]],c,5);arrow([[cx+108,245],[cx+65,325]],c,5);arrow([[cx-65,325],[cx-108,245]],c,5);arrow([[cx-108,185],[cx-65,105]],c,5);text('物質可循環',cx,161,19,c,'center',true)}

   break;}
 case 'wave':{
   function wave(x,y,w,h,cycles,amp,c){line([[x,y],[x+w,y]],gray,2);line([[x,y-h/2],[x,y+h/2]],gray,2);let pts=[];for(let n=0;n<=200;n++)pts.push([x+n*w/200,y-Math.sin(n/200*cycles*2*Math.PI)*amp]);line(pts,c,4)}
   ['低頻／小振幅','高頻／小振幅','低頻／大振幅'].forEach((t,k)=>{if(mode===1&&k===2||mode===2&&k===1)return;const y=mode?72+(k?160:0):18+k*132;panel(40,y,678,120,t);wave(80,y+72,600,70,k===1?5:2,k===2?34:19,k===1?blue:k===2?orange:green);});break;}
 case 'reflect':{
   if(mode!==2)shift(mode===1?180:0,()=>{panel(22,24,355,378,'光線反射');line([[65,282],[335,282]],'#748b94',12);line([[200,89],[200,322]],gray,2,[6,5]);text('法線',200,68,18);arrow([[74,155],[200,282]],fade(orange,1),5);arrow([[200,282],[326,155]],fade(orange,1),5);text('i',166,234,21,orange);text('r',232,234,21,orange);text('i = r',200,360,24,ink);});
   if(mode!==1)shift(mode===2?-187:0,()=>{panel(396,24,342,378,'平面鏡');line([[567,85],[567,338]],'#748b94',10);arrow([[475,276],[475,170]],fade(green,2),7);arrow([[659,276],[659,170]],fade(purple,2),7);line([[475,292],[659,292]],gray,2,[6,4]);text('物',475,320,20);text('虛像',659,320,20,purple);text('物距＝像距',567,365,22);});break;}
 case 'heat':{
   for(let k=0;k<3;k++){if(mode&&mode!==k+1)continue;let x=mode?264:21+k*246;panel(x,36,232,352,['傳導','對流','輻射'][k]);if(k===0){oval(x+56,232,35,26,'#e7a068',red);line([[x+58,224],[x+175,135]],'#8d9c97',18);arrow([[x+74,209],[x+162,145]],fade(orange,1),6);text('金屬匙',x+116,301,18);}
   if(k===1){rect(x+38,118,156,172,'#c7e4ed',blue,18);arrow([[x+68,263],[x+68,158],[x+145,158]],fade(red,2),6);arrow([[x+162,157],[x+162,263],[x+91,263]],fade(blue,2),6);text('熱水上升',x+116,315,18);}
   if(k===2){oval(x+70,160,34,34,'#f0be58',orange);oval(x+167,250,27,27,'#7da6be',blue);for(let i=0;i<3;i++)arrow([[x+100,174+i*12],[x+145,223+i*8]],fade(orange,3),4);text('可穿真空',x+116,315,18)}}break;}
 case 'atom':{
   for(let k=0;k<2;k++){if(mode&&mode!==k+1)continue;let x=mode?213:29+k*365;panel(x,29,334,368,k?'Na⁺ 陽離子':'Na 中性原子');let cx=x+167,cy=215;oval(cx,cy,49,49,'#e7c1a4',orange);text('11 p⁺',cx,cy,21,ink,'center',true);
   [70,102,133].forEach((a,n)=>{ctx.beginPath();ctx.ellipse(cx,cy,a,a*.83,0,0,2*Math.PI);ctx.strokeStyle='#c9cbb9';ctx.lineWidth=2;ctx.stroke();let count=[2,8,k?0:1][n];for(let z=0;z<count;z++){let th=2*Math.PI*z/count;oval(cx+a*Math.cos(th),cy+a*.83*Math.sin(th),7,7,fade(blue,k+1),null)}});text(k?'10 e⁻，帶 +1 電':'11 e⁻，不帶電',cx,365,19,fade(blue,k+1));}break;}
 case 'rate':{
   axes(92,351,600,260,'時間','產物量');line([[92,105],[680,105]],gray,2,[6,5]);curve([[92,351],[149,221],[207,151],[255,114],[330,105],[670,105]],orange,6);curve([[92,351],[200,304],[310,237],[420,176],[535,119],[670,105]],blue,6);label('粉末',245,80,'#fff0de',orange);label('塊狀',414,221,'#e8f1f5',blue);label('總產量相同',560,76,'#edf0dd',green,158);if(mode===1)label('比較起始斜率',220,320,'#fffdf7',ink,175);if(mode===2){oval(670,105,8,8,green,null);line([[560,98],[670,105]],green,2)}break;}
 case 'ph':{
   const colors=['#ac4f4d','#c96351','#da8651','#ecaa61','#dec66d','#d5d07d','#bacd77','#8ebb83','#67ad9b','#5399a5','#4e8aaa','#657fa9','#7777a6','#956e9c','#a16c94'];
   for(let k=0;k<15;k++){let x=29+k*47;rect(x,143,45,61,colors[k],null,7);text(String(k),x+22.5,174,19,k>=3&&k<=9?'#26372d':'#fff','center',true)}
   arrow([[354,240],[43,240]],fade(red,1),5);arrow([[405,240],[716,240]],fade(blue,2),5);text('酸性',177,271,24,red);text('中性',379,271,20,green);text('鹼性',591,271,24,blue);label('藍石蕊 → 紅',178,341,'#fff0de',fade(red,1),166);label('紅石蕊 → 藍',581,341,'#e8f1f5',fade(blue,2),166);break;}
 case 'float':{
   for(let k=0;k<3;k++){if(mode===1&&k===2||mode===2&&k!==2)continue;let x=mode===2?264:mode===1?134+k*246:22+k*246;panel(x,27,232,371,['漂浮','懸浮','沉底'][k]);rect(x+33,113,166,231,'#c5e3eb',blue,10);line([[x+33,134],[x+199,134]],blue,2);let cy=[136,230,316][k];rect(x+87,cy-28,58,56,'#ddc19a','#927b5e',6);let col=fade(blue,k===2?2:1);
   if(k===2){arrow([[x+116,cy-24],[x+116,cy-64]],col,5);arrow([[x+100,cy-24],[x+100,cy+42]],fade(orange,2),5);arrow([[x+146,cy+28],[x+146,cy+2]],fade(green,2),5)}else{arrow([[x+116,cy],[x+116,cy-69]],col,5);arrow([[x+116,cy],[x+116,cy+69]],fade(orange,1),5)}
   text(k===2?'浮力＋支持力＝重量':'浮力＝重量',x+116,373,17,ink);}break;}
 case 'lever':{
   line([[99,209],[680,209]],'#8f795b',14);ctx.beginPath();ctx.moveTo(390,215);ctx.lineTo(340,304);ctx.lineTo(440,304);ctx.closePath();ctx.fillStyle='#9caf85';ctx.fill();text('支點',390,327,21);arrow([[106,128],[106,201]],fade(blue,1),6);arrow([[535,98],[535,201]],fade(orange,1),8);label('20 N',106,104,'#e8f1f5',blue);label('40 N',535,74,'#fff0de',orange);line([[106,245],[390,245]],blue,3);line([[390,245],[535,245]],orange,3);text('30 cm',248,269,20,blue);text('15 cm',462,269,20,orange);text('20 × 30 = 40 × 15',380,380,25,ink,'center',true);break;}
 case 'circuit':{
   function bulb(x,y,col){oval(x,y,22,22,'#f6e3aa',col);line([[x-14,y-14],[x+14,y+14]],col,3);line([[x+14,y-14],[x-14,y+14]],col,3)}
   function battery(x,y){line([[x-17,y-23],[x-17,y+23]],ink,3);line([[x+5,y-13],[x+5,y+13]],ink,5);text('+',x-30,y+31,17);text('−',x+20,y+31,17)}
   
   let b=blue,o=orange;if(mode!==2)shift(mode===1?184:0,()=>{panel(23,29,345,368,'串聯');line([[67,265],[67,125],[323,125],[323,265],[212,265]],b,5);line([[182,265],[67,265]],b,5);battery(202,265);bulb(144,125,b);bulb(246,125,b);arrow([[82,125],[113,125]],b,4);text('I₁ = I₂',195,339,23,b);});
   if(mode!==1)shift(mode===2?-185:0,()=>{panel(392,29,345,368,'並聯');line([[434,265],[434,113],[696,113],[696,265],[579,265]],o,5);line([[549,265],[434,265]],o,5);battery(569,265);line([[434,196],[696,196]],o,5);bulb(566,113,o);bulb(566,196,o);arrow([[454,113],[497,113]],o,4);arrow([[454,196],[497,196]],o,4);text('V₁ = V₂',565,339,23,o);});break;}
 case 'ohm':{
   axes(100,352,580,265,'I（A）','V（V）');for(let i=1;i<=3;i++){text(String(i),100+i*157,376,16);line([[100+i*157,352],[100+i*157,345]],gray,2)}for(let v=2;v<=8;v+=2){let y=352-v*30;line([[100,y],[680,y]],'#e5ddcc',1);text(String(v),80,y,16)}
   line([[100,352],[335.5,82]],fade(orange,1),6);line([[100,352],[571,82]],fade(blue,2),6);line([[100,172],[414,172]],gray,2,[6,5]);line([[257,352],[257,172]],gray,2,[6,5]);line([[414,352],[414,172]],gray,2,[6,5]);if(mode!==2)oval(257,172,7,7,orange,null);if(mode!==1)oval(414,172,7,7,blue,null);label('6 Ω',350,63,'#fff0de',fade(orange,1));label('3 Ω',590,63,'#e8f1f5',fade(blue,2));break;}

 case 'osmosis':{
   for(let k=0;k<2;k++){if(mode&&mode!==k+1)continue;let x=mode?208:24+k*368;panel(x,27,344,371,k?'外液較濃':'外液較稀');rect(x+68,103,209,215,'#dce6b9',green,26);rect(x+(k?104:81),k?145:116,k?137:183,k?131:189,'#c6e3e6',fade(blue,k+1),22);oval(x+115,k?165:151,18,17,'#bfb0d7',purple);text('液泡',x+172,215,21,blue);for(let z=0;z<(k?12:4);z++){oval(x+27+(z%3)*18,145+Math.floor(z/3)*36,4,4,'#c08b59',null);oval(x+294+(z%2)*18,145+Math.floor(z/2)*26,4,4,'#c08b59',null)}
   if(k){arrow([[x+105,204],[x+29,204]],fade(blue,2),6);arrow([[x+238,204],[x+322,204]],fade(blue,2),6);text('水分移出',x+172,353,21,blue);text('質壁分離',x+172,376,16,ink)}
   else{arrow([[x+27,204],[x+99,204]],fade(blue,1),6);arrow([[x+322,204],[x+245,204]],fade(blue,1),6);text('水分移入',x+172,353,21,blue);text('細胞膨脹',x+172,376,16,ink)}}break;}
 case 'enzyme':{
   arrow([[90,350],[703,350]],ink,3);arrow([[90,350],[90,115]],ink,3);
   text('相對活性',37,29,19,ink,'left',true);text('溫度',700,386,19,ink,'right',true);
   curve([[92,350],[145,338],[218,288],[300,181],[365,138],[420,180],[486,279],[552,341],[680,350]],green,6);
   label('最佳溫度',365,78,'#e6edd7',green,146);line([[365,98],[365,138]],green,2,[5,5]);oval(365,142,5,5,green,null);
   if(mode!==2){label('低溫：反應慢',180,78,'#e8f1f5',blue,174);line([[180,98],[180,316]],blue,2,[5,5]);oval(180,316,5,5,blue,null)}
   if(mode!==1){label('高溫：可能失活',595,78,'#ffead9',orange,188);line([[595,98],[595,347]],orange,2,[5,5]);oval(595,347,5,5,orange,null)}

   break;}
 case 'density':{
   axes(99,351,580,257,'','質量（g）');text('體積（cm³）',680,409,17,ink,'right');for(let v=0;v<=60;v+=20){let y=351-v*3.4;line([[99,y],[670,y]],'#ddd9ca',1);text(String(v),75,y,17)}for(let v=10;v<=30;v+=10){let x=99+v*17;text(String(v),x,378,17)}
   line([[99,351],[439,147]],fade(orange,1),6);line([[99,351],[609,147]],fade(blue,2),6);line([[439,351],[439,147]],gray,2,[5,5]);if(mode!==2)oval(439,147,6,6,orange,null);if(mode!==1)oval(439,215,6,6,blue,null);label('甲：3 g/cm³',465,95,'#fff0de',fade(orange,1),160);label('乙：2 g/cm³',590,209,'#e8f1f5',fade(blue,2),160);break;}
 case 'specific':{
   axes(100,344,570,245,'','溫度');text('加熱時間',675,407,17,ink,'right');line([[100,312],[560,85]],fade(orange,1),6);line([[100,312],[560,211]],fade(blue,2),6);line([[560,344],[560,85]],gray,2,[6,4]);label('甲：比熱較小',557,58,'#fff0de',fade(orange,1),180);label('乙：比熱較大',550,243,'#e8f1f5',fade(blue,2),180);text('相同加熱時間',557,370,17,ink);label('同初溫',158,210,'#fffdf7',ink,103);line([[130,228],[103,309]],ink,1.5);break;}
 case 'velocity':{
   axes(100,351,569,252,'t（s）','v（m/s）');let x=100,y=351,xx=612,yy=y-10*23;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-2*23);ctx.lineTo(xx,yy);ctx.lineTo(xx,y);ctx.closePath();if(mode!==1){ctx.fillStyle='#efd9b2';ctx.fill()}line([[x,y-46],[xx,yy]],blue,6);if(mode===1){line([[x,y-46],[xx,y-46],[xx,yy]],orange,3,[7,5]);}line([[xx,y],[xx,yy]],gray,2,[6,4]);text('2',73,y-46,17);text('10',73,yy,17);text('4',xx,y+24,17);label('斜率 = 2 m/s²',383,138,'#e8f1f5',fade(blue,1),200);label('面積 = 24 m',386,284,'#fff0de',fade(orange,2),184);break;}
 case 'neutral':{
   panel(25,28,221,340,'鹽酸');panel(269,28,221,340,'氫氧化鈉');panel(513,28,221,340,'混合後');function ion(t,x,y,col){oval(x,y,27,27,col,'#e1d5c0');text(t,x,y,20,ink,'center',true)}
   for(let k=0;k<2;k++){ion('H⁺',79,132+k*101,mode===2?'#fffdf7':'#efbc9d');ion('Cl⁻',190,132+k*101,mode===1?'#fffdf7':'#c4dbac');ion('OH⁻',317,132+k*101,mode===2?'#fffdf7':'#c4ddeb');ion('Na⁺',437,132+k*101,mode===1?'#fffdf7':'#e8d3a3');ion('Cl⁻',569,132+k*101,mode===1?'#fffdf7':'#c4dbac');ion('Na⁺',677,132+k*101,mode===1?'#fffdf7':'#e8d3a3');}text('水 H₂O',623,329,20,fade(blue,1),'center',true);text('H⁺ + OH⁻ → H₂O',380,399,23,ink,'center',true);break;}
 case 'electromagnet':{
   for(let k=0;k<2;k++){if(mode&&mode!==k+1)continue;let x=mode?207:25+k*365;panel(x,27,345,368,k?'背離觀察者':'朝向觀察者');let cx=x+172,cy=213;oval(cx,cy,34,34,'#e1c4a2','#a17c55');text(k?'×':'•',cx,cy,37,ink,'center',true);let col=fade(blue,k+1);for(let r of [72,117]){ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();let a=-Math.PI/2,p=[cx+r*Math.cos(a),cy+r*Math.sin(a)];arrow([[p[0]+(k?-28:28),p[1]+3],p],col,4)}text(k?'順時針':'逆時針',cx,362,24,col,'center',true)}break;}
 case 'magnet':{
   rect(68,156,116,88,'#c66862',null,12);rect(178,156,116,88,'#5c85a7',null,12);text('N',126,200,27,'#fff');text('S',236,200,27,'#fff');
   for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(420+i*16,200,29,82,0,0,2*Math.PI);ctx.strokeStyle='#b87a42';ctx.lineWidth=5;ctx.stroke()}
   line([[422,282],[422,345],[580,345]],ink,4);line([[532,282],[532,313],[625,313],[625,345],[618,345]],ink,4);oval(598,345,25,24,'#fffdf7',ink);text('G',598,345,19);
   if(mode!==2)arrow([[299,200],[379,200]],fade(orange,1),7);else line([[330,178],[330,222]],gray,5);label(mode===2?'磁鐵靜止':'移動磁鐵',337,105,'#fff0de',orange,172);text('線圈',479,95,23);text(mode===2?'無持續感應電流':'閉路：可感應電流',599,390,18,ink);break;}
 }
 labels.finish();if(typeof p1CanvasEnd==='function')p1CanvasEnd(can,ctx);
}
function refreshPicture(topic,k){const d=diagramLessons[topic];if(!d||!Number.isInteger(k)||!d[2][k])return;document.querySelectorAll('[data-picture]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.picture===k)));const cap=document.getElementById('picture-caption');if(cap)cap.textContent=d[3][k];paintScience(topic,k);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-picture]');if(b&&current>=0&&activeStop>=0)refreshPicture(courseTopics[current][activeStop],Number(b.dataset.picture))});
