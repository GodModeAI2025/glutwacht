import * as T from 'three';
import {net,PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,finish,stats,$,setText,axes,held,tap,flash,impact,moment,view,sound,ambience,load,store,meter} from './engine.js';
import {group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube,noiseMap,span,loftGeo} from './art.js';
import {sandstone,grainMap} from './rock.js';
import {pair} from './waffentreu.js';
import {knight,sparks} from './knight.js';

const r=random(813),range=13.7;
const boss=group(),rig=group(boss),limbs=[],hero=knight(scene),fx=sparks(0xffad39);
const arcRoot=group(boss),warm=unlit(0xff5d19,{toneMapped:false}),hot=unlit(0xffce6a,{toneMapped:false});
const ember=motes(scene,740,0xff842e,.17,{add:true,opacity:.83});
const seeds=Float32Array.from({length:870*5},()=>r());
const blasts=[],names=['Lavapeitsche','Faustschlag','Trittwelle','Feuerspalten'];
let coal,veins,head,heart,core,rope,ring,beam,shield,whipHand,telegraph,glint;
let life,skill,clock,wind,stagger,hit,dead,seal,marked,whipDodge;
const team=pair({
  hero,shield:true,hp:6,fields:['radius','az','hp','dodge','slash','guard','pain','step','runSpeed','fall'],
  init:i=>({radius:8.1,az:.15+i*.62,hp:6,dodge:0,slash:0,guard:0,pain:0,safe:0,knock:0,runSpeed:0,step:0,fall:0}),
  about:'Zwei Ritter, ein Basaltriese. Du steuerst deinen Ritter vollständig. Pariert einer von euch, treffen beide doppelt. Der letzte stehende Ritter kann noch gewinnen.',
  outcome:ok=>ok?'Der Riese ist gefallen':'Beide gefallen',
  summary:v=>v[0]?'Versucht, den Schlag im letzten Moment zu parieren.':'Das Herz im Vulkan ist erloschen.',
  enemy:()=>[life,skill,clock,wind,stagger,hit,dead,seal,marked.a,marked.d],
  validEnemy:([l,s])=>Number.isInteger(l)&&l>=0&&l<=15&&Number.isInteger(s)&&s>=0&&s<4,
  resetEnemy(v){
    if(v[0]<life){sound(117,31,.38,.55,'sine');impact(.18);fx.emit(polar(team.me.az,2.52,1.19))}
    if(v[2]>=wind&&clock<wind&&v[1]===skill)sound(648,55,.63,.54);
    [life,skill,clock,wind,stagger,hit,dead,seal,marked.a,marked.d]=v;
  }
});
const polar=(a,d,y=0)=>vec(sin(a)*d,y,cos(a)*d);
function magma(seed,cells){
  const rr=random(seed),sites=Array.from({length:cells},()=>[rr(),rr()]);
  return paint(256,256,(c,w,h)=>{
    const image=c.createImageData(w,h),a=image.data;
    for(let i=0;i<w*h;i++){
      const y=floor(i/w)/h,x=i%w/w;
      const u=x+.008*sin(41*y+12*x)+.004*sin(137*x-83*y),v=y+.011*cos(73*x+18*y)+.002*cos(154*x+97*y);
      let p=1,q=1;
      for(const [sx,sy] of sites){
        const dx=abs(u-sx),dy=abs(v-sy),k=min(dx,1-dx)**2+min(dy,1-dy)**2;
        if(k<p){q=p;p=k}else if(k<q)q=k;
      }
      const border=(sqrt(q)-sqrt(p)),f=exp(-border*268)*(.67+.34*sin(23*u+sin(54*v)))+rr(0,.034);
      a[4*i]=min(255,590*f);a[4*i+1]=171*f;a[4*i+2]=72*f*f;a[4*i+3]=255;
    }
    c.putImageData(image,0,0);
  });
}
function giant(){
  const fissures=magma(71,106);
  coal=mat(0x3c2722,{map:grainMap(941,false),bumpMap:fissures,bumpScale:.68,roughness:.93,emissive:0xff9a4f,emissiveMap:fissures,emissiveIntensity:1.04,flatShading:true});
  const black=mat(0x302122,{flatShading:true});
  const ribs=loft(rig,coal,[[4.5,.25],[5.3,1.67,1.26],[7.1,2.1,1.54],[8.6,2.42,1.56],[10.23,3.54,2.06],[11.62,3.77,2.08],[12.68,2.47,1.68],[13.62,1.07,1.18],[14,0]],13);
  head=group(rig,0,13.19,.47);
  loft(head,coal,[[.04,.37,.45,0,.39],[.5,1.24,1.36,0,.24],[1.35,1.59,1.53],[2.46,1.79,1.61],[3.32,1.05,1.25],[3.8,.12]],11);
  core=group(rig,0,10.48,1.98);
  heart=mesh(core,new T.OctahedronGeometry(1.11,1),hot);
  const husk=mat(0x301216,{roughness:.7,emissive:0x5c0d04});
  for(let i=0;i<6;i++){
    const a=TAU*i/6;
    const edge=mesh(core,new T.OctahedronGeometry(.41),husk,sin(a)*1.02,cos(a)*1.02,0);
    edge.rotation.z=-a;edge.scale.set(1.31,1.56,1.16);
  }
  glow(core,0xff5d0e,7.5,7.5,0,0,.25,.83);
  const plates=new T.IcosahedronGeometry(1,0);
  const bone=loftGeo([[-.65,0],[-.51,.71],[-.28,1.04],[.18,.88],[.48,.67],[.64,0]],9);
  for(const s of [-1,1]){
    const brow=mesh(head,plates,black,.79*s,2.04,1.24);
    brow.scale.set(1.19,.49,.59);brow.rotation.z=s*.37;
    const eye=orb(head,hot,.54,.116,.14,.67*s,1.75,1.526);eye.rotation.z=s*.36;
    glow(head,0xff4a0b,2.42,1.06,s*.74,1.78,1.74,.94);
    const horn=loft(head,coal,[[0,.61],[1.1,.551,.52,.34*s],[2.1,.32,.38,.571*s],[3.24,0,0,.493*s]],7,1.31*s,2.1,-.28);
    horn.rotation.z=-s*.32;
    const arm=mesh(boss,bone,coal),forearm=mesh(boss,bone,coal);
    const fist=mesh(boss,new T.IcosahedronGeometry(1.83,1),coal);fist.scale.y=1.09;
    const foot=mesh(boss,plates,coal,2*s,.62,.48);foot.scale.set(1.71,1.19,2.29);
    const pauldron=mesh(rig,plates,coal,s*3.48,11.87,.04);pauldron.scale.set(2.28,2.02,1.97);
    const seal=mesh(rig,plates,coal,1.35*s,10.5,1.68);seal.scale.set(1.98,1.921,1.16);
    for(let i=0;i<4;i++){
      const p=loft(rig,black,[[0,.71],[1,.54],[2.3+r(-.31,.66),0]],7,(2.27+.54*i)*s,12.41,r(-.91,.73));
      p.rotation.z=-s*(.3+i*.211);p.rotation.x=r(-.68,.22);
    }
    const thigh=mesh(boss,bone,coal),calf=mesh(boss,bone,coal);
    const knee=mesh(boss,plates,black);knee.scale.set(1.38,1.33,1.64);
    limbs.push({s,arm,forearm,fist,thigh,calf,knee,foot,seal});
    if(s<0)whipHand=fist;
  }
  veins=new T.PointLight(0xff5d15,73,34,1.49);veins.position.set(0,8.2,4.1);boss.add(veins);
  glint=new T.PointLight(0xff671e,21,9,1.62);arcRoot.add(glint);
  rope=mesh(arcRoot,grid(7,74,()=>[0,0,0]),hot,0,0,0,false);rope.frustumCulled=false;
  rope.material.side=T.DoubleSide;
  for(let i=0;i<15;i++)glow(arcRoot,0xff4309,2.21,2.21,0,0,0,.86);
  ring=torus(scene,warm,1,.046,0,.129,0,100);ring.rotation.x=PI/2;
  for(let i=0;i<3;i++){
    const g=group(boss);
    const jet=mesh(g,new T.CylinderGeometry(.01,.528,1,7),hot,0,.5,0);
    for(let j=1;j<=6;j++)mesh(g,jet.geometry,j%2?hot:warm,0,.5,j*2.19);
    const mark=label(g,unlit(0xff6419,{transparent:true,opacity:.76}),.54,13.8,0,.057,7);
    mark.rotation.x=-PI/2;blasts.push({g,mark});
  }
}
function caldera(){
  const cracks=magma(341,194);cracks.repeat.set(2,2);
  const floor=mat(0x262123,{emissiveMap:cracks,emissive:0xf65918,emissiveIntensity:.42,bumpMap:cracks,bumpScale:.171,roughness:.65});
  disc(scene,floor,16.9,.86,0,-.441,0,86);
  const surface=disc(scene,mat(0x7d1705,{emissive:0xff4b0d,emissiveMap:cracks,emissiveIntensity:2.41}),97,.27,0,-1.62,0,72);
  for(let i=0;i<3;i++)torus(scene,unlit(0x993012),6.2+i*4.92,.025,0,.003,0,99).rotation.x=PI/2;
  const rock=mat(0x442322,{flatShading:true,emissiveMap:cracks,emissive:0x591a0a});
  instances(scene,new T.DodecahedronGeometry(1,0),rock,371,(o,i)=>{
    const d=r(17.6,79),a=r(0,TAU),s=r(.38,3.99);
    o.position.copy(polar(a,d,-1.72));o.scale.set(s,s*(d>31?r(.77,5):.43),s*.8);
    o.rotation.set(r(-.16,.16),a,r(-.3,.3));
  });
  const cone=group(scene,-74,-2,-69);
  const hill=grid(74,21,(u,v)=>{
    const a=TAU*u,b=(44*(1-v)**1.346+5)*(1+.11*cos(a*8)+.052*sin(a*22+v*4));
    return [b*sin(a),29*v+sin(a*14),b*cos(a)];
  });
  mesh(cone,hill,rock,0,0,0,false);
  for(let i=0;i<9;i++){
    const a=i/8*3.24-1.6;
    const pts=Array.from({length:26},(_,j)=>{
      const v=j/25,d=(44*(1-v)**1.346+5)*(1+.11*cos(a*8)+.052*sin(a*22+v*4))+.39;
      return vec(d*sin(a)+r(-.6,.6),29*v+sin(a*14)+.46,d*cos(a)+.96);
    });
    tube(cone,warm,pts,r(.07,.31),6,45);
  }
  glow(cone,0xff4708,54,49,0,29,7,1);
  for(let i=0;i<4;i++)glow(cone,0xff8726,7,18,3*sin(i),31+2*i,4,.83);
  glow(cone,0xffb427,25,11,0,29,1,.95);
  bake(cone);cone.scale.set(1.05,1.56,1.05);
  for(let i=0;i<4;i++){
    const smoke=clouds(cone,i*6,39+i*5,0,28+i*14,22+i*6,714+i,'#411410','#27181b');
    smoke.material.opacity=.83;
  }
  for(const a of [-1.22,1.22,3.3]){
    const p=new T.PointLight(0xff6419,168,31,1.72);p.position.copy(polar(a,12,4));scene.add(p);
  }
}

function setup(){
  $('#hud').innerHTML='<div class="heat"><span>Basaltriese</span><b id="pattern"></b></div><div class="meter"><i id="giant"></i></div><div class="heat small"><span>Ritter</span><b id="hearts"></b></div><div class="meter small"><i id="fighter"></i></div>';
  world({top:'#0c090b',horizon:'#7d220c',ground:'#68270e',ambient:'#ffd4ae',light:'#ffa032',sun:[-42,51,-62],glow:0,hemi:1.18,power:1.86,
    density:.0087,fog:'#552138',reflect:.4,exposure:1.11,shadow:21,map:1024});
  giant();caldera();renderer.compile(scene,camera);
}
function reset(){
  team.reset();fx.clear();life=15;
  skill=clock=stagger=hit=dead=seal=whipDodge=0;
  wind=1.94;marked={a:.15,d:8.1};
}
function enemyHit(p){
  const {az,radius,dodge,guard,safe}=p;
  const drift=abs(atan2(sin(az-marked.a),cos(az-marked.a)));
  const contact=[
    radius<12.88,
    polar(marked.a,marked.d).distanceTo(polar(az,radius))<3.41,
    radius<10.36,
    [0,.49,-.49].some(a=>abs(drift-a)<.176)
  ][skill];
  if(!contact||safe>0)return;
  if(dodge>.031&&dodge<.54){
    if(skill===0)whipDodge=.61;
    return;
  }
  if(guard>0&&guard<=.334){
    stagger=2.1;flash('Gekontert',.73);
    sound(1460,290,.67,.26,'triangle');impact(.33,.077);fx.emit(polar(az,radius-.63,1.22),1.34);return;
  }
  if(guard>0){p.guard=0;p.knock=.47;flash('Zurückgedrängt',.58);return}
  p.hp--;p.pain=.41;p.knock=.42;p.safe=.67;impact(.51,.084);
  fx.emit(polar(az,radius,.9));
}
function strike({az,radius}){
  sound(1668,102,.27,.39);sound(572,125,.18,.087,'triangle');
  if(radius>4.93)return;
  if(life===0&&seal<.91)return;
  hit=.26;impact(.29,.066);
  sound(117,31,.38,.55,'sine');sound(1164,62,.34,.68);
  fx.emit(polar(az,2.52,life===0?1.83:1.19),1.12);
  if(life===0){dead=.001;sound(68,18,1.56,.81,'sine');impact(.71,.12);return}
  const before=life;life=max(0,life-(stagger>0?2:1));
  if(life===0){flash('Herz offen',.83);sound(188,41,.93,.49,'sine')}
  else if(before>7&&life<=7)flash('Er wird schneller',.82);
}
function tick(dt,t){
  fx.tick(dt);
  if(dead>0||!team.alive()){
    dead+=dt;
    if(dead>1.31){
      $('#flash').hidden=true;
      if(team.alive())finish(true,'Erstarrt','Das Herz erlischt. Du hast den Basaltriesen in '+t.toFixed(1).replace('.',',')+' Sekunden besiegt.');
      else finish(false,'Gefallen','Die Risse glühen kurz vor jedem Treffer. Rolle durch die Peitsche oder heb im letzten Moment den Schild.');
    }
    return;
  }
  stagger=max(0,stagger-dt);hit=max(0,hit-dt);whipDodge=max(0,whipDodge-dt);
  if(life===0)seal=min(1,seal+dt*1.36);
  for(const [i,p] of team.all.entries()){
    if(!p.hp){p.fall=min(1,p.fall+dt);continue}
    const a=team.moves(i);
    p.pain=max(0,p.pain-dt);p.safe=max(0,p.safe-dt);p.knock=max(0,p.knock-dt);
    if(p.dodge>0&&(p.dodge+=dt)>.691)p.dodge=0;
    if(p.slash>0&&(p.slash+=dt)>.55)p.slash=0;
    if(a.roll&&!p.dodge&&!p.pain){p.dodge=.001;p.guard=0;p.slash=0;sound(571,179,.37,.45)}
    if(a.block&&!p.dodge&&!p.slash&&!p.pain)p.guard+=dt;
    else p.guard=0;
    const speed=p.dodge?6.26:p.guard?2.54:4.08;
    const vx=a.x*speed,vy=p.dodge&&!a.x&&!a.y?.82:a.y;
    p.radius=clamp(p.radius-vy*speed*dt+p.knock*dt*14,3.54,range);p.az+=vx*dt/p.radius;
    p.runSpeed=damp(p.runSpeed,clamp(hypot(a.x,a.y)),8,dt);p.step+=p.runSpeed*dt*10;
    if(a.cut&&!p.slash&&!p.pain&&!p.guard&&(!p.dodge||p.dodge>.211))p.slash=.001;
    if(!dead&&p.slash>=.131&&p.slash-dt<.131)strike(p);
  }
  if(life>0&&!stagger){
    const was=clock;
    clock+=dt*(life<=7?1.33:1);
    if(was<wind-.44){const p=team.target(skill);marked.a=p.az;marked.d=p.radius}
    if(was<wind-.68&&clock>=wind-.68)sound(246,711,.716,.255,'triangle');
    if(was<wind&&clock>=wind){
      sound(skill===0?1703:361,55,.83,.8);sound(103,21,.78,.62,'sine');impact(.195);
      for(const p of team.all)if(p.hp)enemyHit(p);
    }
    if(clock>wind+1.02){
      skill=(skill+1)%4;clock=0;wind=1.389;
    }
  }
  const {slash}=team.me;
  if(whipDodge>0&&slash>.033&&slash<.365&&skill===0&&clock<wind+.61)moment('lavahieb',.051);
  ambience(302+206*sin(t*1.3),.52,33+.7*sin(t*3),.064);
}
function whip(t,p){
  arcRoot.visible=skill===0&&p>-.81&&p<.71&&!dead&&!seal;
  if(!arcRoot.visible)return;
  const origin=whipHand.position,point=rope.geometry.attributes.position;
  const sweep=clamp(p*3.4,-1.62,1.93);
  const target=vec(sin(sweep)*13.2,1.22+max(0,-p)*6.7,cos(sweep)*13.2);
  const bends=new T.CatmullRomCurve3([
    origin.clone(),origin.clone().add(vec(-.4,.46,2)),vec(-6.14,1.37+max(0,-p)*6.1,4.7),
    vec(-1.36+4*sin(sweep),1.48+max(0,-p)*5.5,4.31+sin(p*3)),
    target.clone().lerp(vec(3.21,1.2,7.3),.45),target
  ]);
  const dir=vec(),binormal=vec(),normal=vec(),axis=vec(0,1,0);
  for(let j=0;j<=74;j++){
    const u=j/74,q=bends.getPoint(u);q.y+=.12*sin(7*u+t*26);
    bends.getTangent(u,dir);
    normal.crossVectors(dir,axis).normalize();binormal.crossVectors(normal,dir).normalize();
    const rad=(.195-.108*u)*(.96+.29*sin(u*59+t*31)+.17*sin(u*194-t*36));
    for(let i=0;i<=7;i++){
      const a=i/7*TAU;
      point.setXYZ(8*j+i,q.x+rad*(cos(a)*normal.x+sin(a)*binormal.x),
        q.y+rad*(cos(a)*normal.y+sin(a)*binormal.y),q.z+rad*(cos(a)*normal.z+sin(a)*binormal.z));
    }
    if(j%5===0)arcRoot.children[2+j/5].position.copy(q);
    if(j===42)glint.position.copy(q);
  }
  point.needsUpdate=true;
}
function poseGiant(t){
  const p=clock-wind;
  const light=seal?0:smooth(-.86,-.03,p)*(1-smooth(.09,.54,p));
  const open=smooth(0,1,seal);
  const tired=stagger?min(1,stagger*1.61):open;
  const lifting=light*(1-smooth(-.32,.014,p)),blow=seal?0:smooth(-.28,-.015,p)*(1-smooth(.13,.84,p));
  boss.rotation.y=marked.a;
  const demise=team.alive()?smooth(0,1.27,dead):0;
  rig.position.y=-tired*3.09+.171*sin(t*2.7)-demise*4;
  rig.rotation.x=tired*.206+blow*.109+demise*.23;
  rig.rotation.z=skill===0?-.123*light:0;
  head.rotation.x=.21+.154*sin(t*1.46)+tired*.48;
  core.visible=life===0;
  core.position.set(0,10.48-open*3.74,2.11+open*1.83);
  core.scale.setScalar((1+.126*sin(t*14))*(1-demise));
  if(open){
    rig.updateMatrix();
    core.position.set(0,2.47,3.21).applyMatrix4(rig.matrix.clone().invert());
  }
  heart.rotation.y=t*3;
  coal.emissiveIntensity=(.68+2.32*light+hit*6.8+sin(t*4.313)*.17)*(1-demise*.946);
  veins.intensity=(39+86*light+322*hit)*(1-demise*.97);
  for(const a of limbs){
    const {s}=a;
    const knee=vec(2.19*s,3.47-tired*1.46,1.4+tired);
    const foot=vec(2.19*s,.77+(skill===2&&s>0?lifting*3.53:0),.43);a.foot.position.copy(foot);
    a.knee.position.copy(knee);
    span(a.thigh,vec(1.34*s,rig.position.y+6.84,tired*2.7),knee,1.643);
    span(a.calf,knee,foot,1.313);
    a.seal.position.x=s*(1.3+open*1.48);a.seal.rotation.z=s*(.17+.64*open);
    const shoulder=vec(s*3.42,11.89,0).applyEuler(rig.rotation).add(rig.position);
    const elbow=vec(s*(5.63+lifting),7.39+lifting*4.21-2*tired,1.06+tired*2+blow*2);
    const fist=vec(s*5.31,4.56+.42*sin(t*2+s)+lifting*8.01-tired*2.7,3.23);
    if(skill===0&&s<0)fist.lerp(vec(-3.48,2.81,3.89),blow);
    if(skill===1)fist.lerp(vec(1.53*s,1.04,min(marked.d,10.9)),blow);
    a.fist.position.copy(fist);
    span(a.arm,shoulder,elbow,1.55);span(a.forearm,elbow,fist,1.64);
  }
  whip(t,p);
  ring.visible=!dead&&!seal&&p>-.72&&p<.49&&(skill===1||skill===2);
  const radiusFx=skill===2?max(.66,8.35+p*10.4):3.39;
  ring.position.copy(skill===2?vec(0,.137,0):polar(marked.a,marked.d,.128));ring.scale.set(radiusFx,radiusFx,1);
  for(let i=0;i<3;i++){
    const b=blasts[i];b.g.visible=!dead&&!seal&&skill===3&&p>-.75&&p<.43;
    b.g.rotation.y=(i-1)*.49;
    for(const o of b.g.children)if(o!==b.mark){
      const size=.01+3.65*blow*blow*(.86+.25*sin(t*19+o.position.z));
      o.rotation.z=.116*sin(t*13+i+o.position.z);
      o.scale.y=size;o.position.y=size*.5;
    }
  }
}
function draw(dt,t){
  for(const {mesh,az,radius,step,runSpeed,dodge,slash,guard,pain,hp,fall} of team.all){
    mesh.root.position.copy(polar(az,radius));mesh.root.rotation.y=az+PI;
    mesh.pose(t,{step,run:runSpeed,roll:min(1,dodge/.571),attack:slash/.55,block:clamp(guard*11),hurt:pain,fall:!hp?min(1,fall+dead):0});
  }
  const {az,radius,dodge,runSpeed,hp:heroLife}=team.me;
  if(net.guest){fx.tick(dt);ambience(302+206*sin(t*1.3),.52,33+.7*sin(t*3),.064)}
  poseGiant(t);
  ember.update((p,i)=>{
    const a=5*i,u=wrap(seeds[a]+t*(.09+.18*seeds[a+1]),1);
    const v=seeds[a+2]*TAU,rad=3.54+seeds[a+3]*19.71;
    p.setXYZ(i,rad*sin(v)+sin(t*2+i)*u,18*u,rad*cos(v)+u*u*3);
  });
  const title=state.phase==='intro'&&camera.aspect>1;
  const theta=az+(title?.38:.095);
  const at=polar(theta,radius+12.6+(camera.aspect<1?4.7:0),3.49+runSpeed*.22);
  const focus=polar(az,radius*.14,6.78-2.37*seal);
  if(title)focus.x-=4.2;
  view(at,focus,71.43+runSpeed*2.73+(dodge?3.7:0),dt,6.83);
  meter('#giant',life/15);meter('#fighter',heroLife/6);
  setText('#hearts',heroLife+' / 6');
  setText('#pattern',life===0?'Herz offen':stagger?'Taumelt':names[skill]);
}
run({duo:team.duo,id:'glutwacht',title:'Glut\nwacht',over:'Vulkan    /    Der Basaltriese',start:'Antreten',
  text:'Seine Risse glühen vor dem Schlag. Rolle unter der Peitsche hindurch oder pariere im letzten Moment.',
  aside:'Geh nah an die Füße. Wenn das Herz offenliegt, fehlt noch ein Treffer.',
  controls:[['WASD','Gehen'],['J / Klick','Hieb'],['Leertaste','Rolle'],['K halten','Schild heben']],
  phone:'Links steuern. Mit „Hieb“ zuschlagen, mit „Rolle“ ausweichen oder „Schild“ halten.',
  actions:[['KeyJ','Hieb','J'],['Space','Rolle','␣'],['KeyK','Schild','K']],mouseKey:'KeyJ',mouseAxis:true,
  hintDuration:2.41,loss:'Der Vulkan wacht',victory:'Der Vulkan ruht',setup,reset,tick,draw});
