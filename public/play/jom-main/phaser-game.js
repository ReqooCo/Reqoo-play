const W=1280,H=720;
const cfg={type:Phaser.WEBGL,parent:'game',backgroundColor:'#65cdf4',scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH,width:W,height:H},render:{antialias:true,powerPreference:'high-performance'},scene:{preload,create,update}};
let cat,shadow,butterfly,prompt,dir=1,locked=false,sudahMula=false,world;
function preload(){this.load.svg('world-01','./assets/world-01.svg?v=1',{width:W,height:H});this.load.svg('reqoo-cat','./assets/reqoo-cat.svg?v=2',{width:360,height:430});}
function create(){const s=this,w=s.scale.width,h=s.scale.height,u=Math.min(1,h/720,w/440); // u: skala tulisan ikut skrin
 world=s.add.image(w/2,h/2,'world-01').setDepth(0);world.setScale(Math.max(w/world.width,h/world.height));
 s.add.text(100*u,42*u,'REQOO.PLAY',{fontFamily:'Arial',fontSize:24*u,fontStyle:'bold',color:'#ffffff',stroke:'#3d704f',strokeThickness:3}).setDepth(10);
 const by=(w<600?150:80)*u,bubble=s.add.rectangle(w/2,by,Math.min(380*u,w-32),104*u,0xfffdf4,1);bubble.setStrokeStyle(4*u,0xf0c84b).setDepth(10).setInteractive({useHandCursor:true}).on('pointerdown',()=>speak('Kucing'));
 s.add.text(w/2,by-14*u,'Kucing',{fontFamily:'Arial',fontSize:46*u,fontStyle:'bold',color:'#4a3429'}).setOrigin(.5).setDepth(11);
 s.add.text(w/2,by+32*u,'🔊  Tekan untuk dengar',{fontFamily:'Arial',fontSize:16*u,fontStyle:'bold',color:'#5b6e87'}).setOrigin(.5).setDepth(11);
 shadow=s.add.ellipse(s.scale.width*.34,s.scale.height*.79,220*saiz(),38*saiz(),0x254833,.20).setDepth(4);
 cat=s.add.image(s.scale.width*.34,s.scale.height*.79,'reqoo-cat').setOrigin(.5,1).setScale(.70).setDepth(6);cat.setInteractive({useHandCursor:true});cat.on('pointerdown',()=>jump(s));
 butterfly=s.add.text(s.scale.width*.62,s.scale.height*.60,'🦋',{fontSize:70*u}).setOrigin(.5).setDepth(7).setInteractive({useHandCursor:true});butterfly.on('pointerdown',()=>chase(s));
 prompt=s.add.text(w/2,by+84*u,'👆 Sentuh kucing atau rama-rama',{fontFamily:'Arial',fontSize:18*u,fontStyle:'bold',color:'#4b382e',backgroundColor:'#fffdf2',padding:{left:16*u,right:16*u,top:8*u,bottom:8*u}}).setOrigin(.5).setDepth(10);
 const butang=(x,warna,t,f)=>{s.add.circle(x,54*u,30*u,warna).setDepth(12).setInteractive({useHandCursor:true}).on('pointerdown',f);s.add.text(x,54*u,t,{fontSize:26*u,color:'#fff'}).setOrigin(.5).setDepth(13)};
 butang(54*u,0xffd34f,'⌂',()=>{location.href='/play/'});butang(w-54*u,0x4f9fe8,'🔊',()=>speak('Kucing'));
 cat.setScale(.70*saiz());if(!sudahMula){sudahMula=true;speak('Kucing')}
 const semula=()=>{clearTimeout(s.tunggu);s.tunggu=setTimeout(()=>{locked=false;dir=1;s.scene.restart()},200)};s.scale.on('resize',semula);s.events.once('shutdown',()=>s.scale.off('resize',semula));
}
// Saiz sebenar skrin, supaya kucing dan rama-rama kekal dalam pandangan telefon
const lebar=()=>world.scene.scale.width,tinggi=()=>world.scene.scale.height,saiz=()=>Math.min(1,lebar()/620,tinggi()/720);
function update(t){if(!cat||locked)return;cat.x+=dir*lebar()*.00045;cat.setScale(dir>0?.70*saiz():-.70*saiz(),.70*saiz());cat.y=tinggi()*.79+Math.sin(t/115)*4;cat.angle=Math.sin(t/100)*1.4;shadow.x=cat.x;shadow.scaleX=.86+Math.sin(t/160)*.04;butterfly.x=lebar()*.62+Math.cos(t/520)*lebar()*.09;butterfly.y=tinggi()*.60+Math.sin(t/360)*24;if(cat.x>lebar()*.55)dir=-1;if(cat.x<lebar()*.19)dir=1;}
function jump(s){if(locked)return;locked=true;prompt.setText('🦘 Lompat!');s.tweens.add({targets:cat,y:tinggi()*.62,scaleX:dir>0?.80*saiz():-.80*saiz(),scaleY:.58*saiz(),angle:dir*7,duration:300,ease:'Sine.easeOut',yoyo:true,onComplete:()=>{cat.setScale(dir>0?.70*saiz():-.70*saiz(),.70*saiz());cat.angle=0;locked=false;prompt.setText('🔊 Cuba sebut: kucing!');speak('Lompat!')}})}
function chase(s){if(locked)return;locked=true;prompt.setText('🐾 Kejar rama-rama!');const targetX=butterfly.x-50;const targetY=tinggi()*.79;s.tweens.add({targets:cat,x:targetX,y:targetY,duration:900,ease:'Sine.easeInOut',onUpdate:()=>cat.setScale(cat.x<targetX?.76*saiz():-.76*saiz(),.70*saiz()),onComplete:()=>{jump(s);s.time.delayedCall(1000,()=>{locked=false;prompt.setText('🔊 Kucing! Cuba sebut kucing!');speak('Kucing')})}})}
function speak(text){try{const u=new SpeechSynthesisUtterance(text);u.lang='ms-MY';u.rate=.68;u.pitch=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
new Phaser.Game(cfg);