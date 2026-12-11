"use client";
import { useEffect, useRef } from "react";
import { Application, Assets, Container, Rectangle, Sprite, Graphics, Text } from "pixi.js";
import { HOME_OBJECT_ASSET_BY_INSTANCE, HOME_SCENE_ASSETS, PLAYER_BASE_ASSETS } from "../../content/assets";
import type { AvatarBase } from "../../engine/types";

type Props = { objects:{id:string;name:string}[];avatarBase:AvatarBase;selectedId:string;onSelectObject:(id:string)=>void;onReadyChange:(ready:boolean)=>void };
const WIDTH=1600,HEIGHT=900;
const PLACEMENT:Record<string,{x:number;y:number;w:number;h:number;z:number}>={
 "bed-01":{x:65,y:590,w:340,h:235,z:10},"wardrobe-01":{x:1370,y:310,w:170,h:390,z:20},
 "desk-01":{x:690,y:570,w:300,h:240,z:30},"computer-01":{x:745,y:470,w:150,h:120,z:35},
 "sofa-01":{x:1030,y:590,w:330,h:235,z:40}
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
    instance.canvas.style.width="100%";instance.canvas.style.height="100%";instance.canvas.setAttribute("aria-hidden","true");root.appendChild(instance.canvas);
    const stage=new Container();stage.sortableChildren=true;instance.stage.addChild(stage);
    const [room,male,female,...textures]=await Promise.all([Assets.load(HOME_SCENE_ASSETS.room),Assets.load(PLAYER_BASE_ASSETS.male),Assets.load(PLAYER_BASE_ASSETS.female),...Object.values(HOME_OBJECT_ASSET_BY_INSTANCE).map(url=>Assets.load(url))]);
    if(cancelled)return;
    const background=new Sprite(room);background.anchor.set(.5);background.position.set(WIDTH/2,HEIGHT/2);const cover=Math.max(WIDTH/room.width,HEIGHT/room.height);background.width=room.width*cover;background.height=room.height*cover;stage.addChild(background);
    const avatar=new Sprite(avatarBase==="male"?male:female);avatar.anchor.set(.5,1);avatar.position.set(760,835);avatar.width=155;avatar.height=235;avatar.zIndex=50;stage.addChild(avatar);
    const assetIds=Object.keys(HOME_OBJECT_ASSET_BY_INSTANCE);
    const outlines=new Map<string,Graphics>();
    for(const object of objects){
     const p=PLACEMENT[object.id];if(!p)continue;
     const node=new Container();node.position.set(p.x,p.y);node.zIndex=p.z;node.eventMode="static";node.cursor="pointer";node.hitArea=new Rectangle(0,0,p.w,p.h+48);
     const index=assetIds.indexOf(object.id);
     if(index>=0){const sprite=new Sprite(textures[index]);sprite.width=p.w;sprite.height=p.h;node.addChild(sprite);}
     if(object.id==="computer-01"){
      const computer=new Container();
      const frame=new Graphics().roundRect(8,4,134,82,7).fill({color:0x25323d}).stroke({color:0x81939c,width:3});
      const screen=new Graphics().roundRect(15,11,120,66,3).fill({color:0x102a35}).stroke({color:0x5e8d91,width:2});
      const glow=new Graphics().roundRect(22,18,106,52,2).fill({color:0x315c63});
      const stand=new Graphics().rect(67,86,16,20).fill({color:0x52616a});
      const base=new Graphics().roundRect(48,104,54,7,3).fill({color:0x35434c});
      const keyboard=new Graphics().roundRect(8,112,134,8,3).fill({color:0x8e9a98}).stroke({color:0x34424a,width:1});
      computer.addChild(frame,screen,glow,stand,base,keyboard);node.addChild(computer);
     }
     const outline=new Graphics();outline.roundRect(-4,-4,p.w+8,p.h+8,14).stroke({color:0x55e4cb,width:5});outline.alpha=object.id===selectedIdRef.current?1:0;node.addChild(outline);outlines.set(object.id,outline);
     const label=new Text({text:object.name,style:{fontFamily:"Arial",fontSize:22,fontWeight:"600",fill:0xe7e8e3}});
     label.anchor.set(0.5);label.position.set(p.w/2,p.h+24);
     const labelBackground=new Graphics().roundRect((p.w-label.width-28)/2,p.h+7,label.width+28,34,17).fill({color:0x0d131a,alpha:0.82});
     node.addChild(labelBackground,label);
     node.on("pointertap",()=>selectRef.current(object.id));stage.addChild(node);
    }
    selectRef.current=(id)=>{for(const [key,outline] of outlines)outline.alpha=key===id?1:0;onSelectObject(id);};
    const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;instance.renderer.resize(w,h);const scale=Math.min(w/WIDTH,h/HEIGHT);stage.scale.set(scale);stage.position.set((w-WIDTH*scale)/2,(h-HEIGHT*scale)/2);};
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
