"use client";
import { useEffect, useRef } from "react";
import { Application, Assets, Container, Rectangle, Sprite, Graphics, Text } from "pixi.js";
import { HOME_OBJECT_ASSET_BY_INSTANCE, HOME_SCENE_ASSETS, PLAYER_BASE_ASSETS } from "../../content/assets";
import type { AvatarBase } from "../../engine/types";

type Props = { objects:{id:string;name:string}[];avatarBase:AvatarBase;selectedId:string;onSelectObject:(id:string)=>void;onReadyChange:(ready:boolean)=>void };
type Placement={x:number;y:number;w:number;h:number;z:number};
const DESKTOP_SIZE={width:1600,height:1120};
const MOBILE_SIZE={width:900,height:1000};
const DESKTOP:Record<string,Placement>={
 "bed-01":{x:35,y:515,w:500,h:350,z:10},
 "wardrobe-01":{x:1290,y:245,w:290,h:500,z:20},
 "desk-01":{x:640,y:525,w:430,h:340,z:30},
 "computer-01":{x:700,y:410,w:230,h:180,z:35},
 "sofa-01":{x:960,y:515,w:480,h:340,z:40}
};
const MOBILE:Record<string,Placement>={
 "bed-01":{x:10,y:610,w:360,h:280,z:10},
 "wardrobe-01":{x:610,y:360,w:260,h:420,z:20},
 "desk-01":{x:300,y:610,w:340,h:270,z:30},
 "computer-01":{x:355,y:475,w:190,h:155,z:35},
 "sofa-01":{x:20,y:405,w:350,h:250,z:40}
};
export default function PixiHomeScene({objects,avatarBase,selectedId,onSelectObject,onReadyChange}:Props){
 const host=useRef<HTMLDivElement>(null);
 const selectRef=useRef<(id:string)=>void>(()=>undefined);
 const selectedIdRef=useRef(selectedId);
 useEffect(()=>{selectedIdRef.current=selectedId;},[selectedId]);
 useEffect(()=>{
  let cancelled=false;let app:Application|undefined;let observer:ResizeObserver|undefined;
  let initialized=false;let destroyed=false;
  const destroyApp=()=>{if(!initialized||destroyed||!app)return;destroyed=true;app.destroy(true,{children:true,texture:false,textureSource:false});};
  const root=host.current;if(!root)return;
  const start=async()=>{
   const instance=new Application();app=instance;
   try{
    await instance.init({background:"#202a34",backgroundAlpha:0,antialias:true,autoDensity:true,resolution:Math.min(window.devicePixelRatio||1,2),preference:"webgl",width:root.clientWidth||800,height:root.clientHeight||450});
    initialized=true;
    if(cancelled){destroyApp();return;}
    instance.canvas.style.width="100%";instance.canvas.style.height="100%";instance.canvas.style.display="block";instance.canvas.setAttribute("aria-hidden","true");root.appendChild(instance.canvas);
    const stage=new Container();stage.sortableChildren=true;instance.stage.addChild(stage);
    const [room,male,female,...textures]=await Promise.all([Assets.load(HOME_SCENE_ASSETS.room),Assets.load(PLAYER_BASE_ASSETS.male),Assets.load(PLAYER_BASE_ASSETS.female),...Object.values(HOME_OBJECT_ASSET_BY_INSTANCE).map(url=>Assets.load(url))]);
    if(cancelled)return;
    const background=new Sprite(room);background.anchor.set(.5);stage.addChild(background);
    const avatar=new Sprite(avatarBase==="male"?male:female);avatar.anchor.set(.5,1);avatar.zIndex=50;stage.addChild(avatar);
    const assetIds=Object.keys(HOME_OBJECT_ASSET_BY_INSTANCE);
    const nodes=new Map<string,Container>();
    const labels=new Map<string,Text>();
    const selectionGlows=new Map<string,Graphics>();
    const computerNodes=new Map<string,Container>();
    for(const object of objects){
     const p=DESKTOP[object.id];if(!p)continue;
     const node=new Container();node.zIndex=p.z;node.eventMode="static";node.cursor="pointer";
     const index=assetIds.indexOf(object.id);
     if(index>=0){const sprite=new Sprite(textures[index]);sprite.anchor.set(.5,1);sprite.x=p.w/2;sprite.y=p.h;sprite.width=p.w;sprite.height=p.h;node.addChild(sprite);}
     if(object.id==="computer-01"){
      const computer=new Container();
      const frame=new Graphics().roundRect(8,4,184,112,9).fill({color:0x25323d}).stroke({color:0x81939c,width:4});
      const screen=new Graphics().roundRect(17,13,166,91,4).fill({color:0x102a35}).stroke({color:0x5e8d91,width:3});
      const glow=new Graphics().roundRect(27,23,146,70,3).fill({color:0x315c63});
      const stand=new Graphics().rect(91,118,18,28).fill({color:0x52616a});
      const base=new Graphics().roundRect(66,145,68,9,4).fill({color:0x35434c});
      const keyboard=new Graphics().roundRect(8,157,184,11,4).fill({color:0x8e9a98}).stroke({color:0x34424a,width:1});
      computer.addChild(frame,screen,glow,stand,base,keyboard);computer.x=p.w/2-100;computer.y=p.h-170;node.addChild(computer);computerNodes.set(object.id,computer);
     }
     const glow=new Graphics().ellipse(p.w/2,p.h-2,p.w*.43,15).fill({color:0x55e4cb,alpha:.28});glow.alpha=object.id===selectedIdRef.current?1:0;node.addChildAt(glow,0);selectionGlows.set(object.id,glow);
     const label=new Text({text:object.name,style:{fontFamily:"Arial",fontSize:26,fontWeight:"600",fill:0xf7f8f5}});
     label.anchor.set(.5);label.position.set(p.w/2,p.h+35);
     const labelBg=new Graphics().roundRect((p.w-label.width-32)/2,p.h+13,label.width+32,44,20).fill({color:0x0d131a,alpha:.9});
     node.addChild(labelBg,label);
     node.hitArea=new Rectangle(0,0,p.w,p.h+64);
     node.on("pointertap",()=>selectRef.current(object.id));
     stage.addChild(node);nodes.set(object.id,node);labels.set(object.id,label);
    }
    selectRef.current=(id)=>{for(const [key,glow] of selectionGlows)glow.alpha=key===id?1:0;onSelectObject(id);};
    const resize=()=>{
     const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;
     instance.renderer.resize(w,h);
     const portrait=w/h<1.08;
     const size=portrait?MOBILE_SIZE:DESKTOP_SIZE;
     const placements=portrait?MOBILE:DESKTOP;
     background.position.set(size.width/2,size.height/2);
     const cover=Math.max(size.width/room.width,size.height/room.height);
     background.width=room.width*cover;background.height=room.height*cover;
     avatar.texture=avatarBase==="male"?male:female;
     avatar.position.set(portrait?465:760,portrait?955:1080);
     avatar.width=portrait?250:285;avatar.height=portrait?375:425;
     for(const object of objects){
      const p=placements[object.id];const node=nodes.get(object.id);if(!p||!node)continue;
      node.position.set(p.x,p.y);node.hitArea=new Rectangle(0,0,p.w,p.h+64);
      const sprite=node.children.find(child=>child instanceof Sprite) as Sprite|undefined;
      if(sprite){sprite.x=p.w/2;sprite.y=p.h;sprite.width=p.w;sprite.height=p.h;}
      const glow=selectionGlows.get(object.id);if(glow){glow.clear().ellipse(p.w/2,p.h-2,p.w*.43,15).fill({color:0x55e4cb,alpha:.28});glow.alpha=object.id===selectedIdRef.current?1:0;}\n      const computer=computerNodes.get(object.id);if(computer){computer.x=p.w/2-100;computer.y=p.h-170;}
      const label=labels.get(object.id);if(label){label.x=p.w/2;label.y=p.h+35;}
      const labelBg=node.children.find(child=>child instanceof Graphics && child!==glow) as Graphics|undefined;
      if(labelBg){labelBg.clear().roundRect((p.w-(label?.width??0)-32)/2,p.h+13,(label?.width??0)+32,44,20).fill({color:0x0d131a,alpha:.9});}
     }
     const scale=Math.min(w/size.width,h/size.height);
     stage.scale.set(scale);stage.position.set((w-size.width*scale)/2,(h-size.height*scale)/2);
    };
    observer=new ResizeObserver(resize);observer.observe(root);resize();
    onReadyChange(true);
   }catch{
    root.dataset.renderer="fallback";onReadyChange(false);destroyApp();
   }
  };
  void start();
  return()=>{cancelled=true;observer?.disconnect();selectRef.current=()=>undefined;destroyApp();onReadyChange(false);};
 },[objects,avatarBase,onSelectObject,onReadyChange]);
 return <div className="pixi-home-scene">
  <div ref={host} className="pixi-home-canvas" aria-label="Interactive starter room"/>
  <div className="scene-accessible-controls" role="group" aria-label="Select a room object">
   {objects.map(object=><button key={object.id} type="button" aria-pressed={selectedId===object.id} onClick={()=>selectRef.current(object.id)}>Select {object.name}</button>)}
  </div>
 </div>;
}
