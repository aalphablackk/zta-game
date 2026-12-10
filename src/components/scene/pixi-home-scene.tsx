"use client";
import { useEffect, useRef } from "react";
import { Application, Assets, Container, Rectangle, Sprite, Graphics } from "pixi.js";
import { HOME_OBJECT_ASSET_BY_INSTANCE, HOME_SCENE_ASSETS, PLAYER_BASE_ASSETS } from "../../content/assets";
import type { AvatarBase } from "../../engine/types";

type Props = { objects: {id:string;name:string}[]; avatarBase:AvatarBase; selectedId:string; onSelectObject:(id:string)=>void };
const SIZE={width:1600,height:900};
const PLACEMENT:Record<string,{x:number;y:number;w:number;h:number;z:number}>={
 "bed-01":{x:65,y:590,w:340,h:235,z:10},"wardrobe-01":{x:1370,y:310,w:170,h:390,z:20},
 "desk-01":{x:690,y:570,w:300,h:240,z:30},"computer-01":{x:745,y:470,w:150,h:120,z:35},
 "sofa-01":{x:1030,y:590,w:330,h:235,z:40}
};
export default function PixiHomeScene({objects,avatarBase,selectedId,onSelectObject}:Props){
 const host=useRef<HTMLDivElement>(null);
 const propsRef=useRef({objects,avatarBase,selectedId});
 propsRef.current={objects,avatarBase,selectedId};
 const select=useRef(onSelectObject); select.current=onSelectObject;
 const highlights=useRef<Map<string,Graphics>>(new Map());
 useEffect(()=>{
  let cancelled=false; let app:Application|undefined; let observer:ResizeObserver|undefined;
  const root=host.current; if(!root)return;
  const start=async()=>{
   const instance=new Application(); app=instance;
   try{
    await instance.init({background:"#202a34",backgroundAlpha:0,antialias:true,autoDensity:true,resolution:Math.min(window.devicePixelRatio||1,2),preference:"webgl",width:root.clientWidth||800,height:root.clientHeight||450});
    if(cancelled){instance.destroy(true,{children:true,texture:false,textureSource:false});return;}
    instance.canvas.style.width="100%";instance.canvas.style.height="100%";instance.canvas.setAttribute("aria-hidden","true");root.appendChild(instance.canvas);
    const stage=new Container();stage.sortableChildren=true;instance.stage.addChild(stage);
    const [room,male,female,...textures]=await Promise.all([Assets.load(HOME_SCENE_ASSETS.room),Assets.load(PLAYER_BASE_ASSETS.male),Assets.load(PLAYER_BASE_ASSETS.female),...Object.values(HOME_OBJECT_ASSET_BY_INSTANCE).map(url=>Assets.load(url))]);
    if(cancelled)return;
    const bg=new Sprite(room);bg.anchor.set(.5);bg.position.set(800,450);const cover=Math.max(1600/room.width,900/room.height);bg.width=room.width*cover;bg.height=room.height*cover;stage.addChild(bg);
    const avatar=new Sprite(propsRef.current.avatarBase==="male"?male:female);avatar.anchor.set(.5,1);avatar.position.set(760,835);avatar.width=155;avatar.height=235;avatar.zIndex=50;stage.addChild(avatar);
    const ids=Object.keys(HOME_OBJECT_ASSET_BY_INSTANCE);
    for(const object of propsRef.current.objects){
     const p=PLACEMENT[object.id];if(!p)continue;
     const node=new Container();node.position.set(p.x,p.y);node.zIndex=p.z;node.eventMode="static";node.cursor="pointer";node.hitArea=new Rectangle(0,0,p.w,p.h+30);
     const index=ids.indexOf(object.id);
     if(index>=0){const sprite=new Sprite(textures[index]);sprite.width=p.w;sprite.height=p.h;node.addChild(sprite);}
     const outline=new Graphics();outline.roundRect(-4,-4,p.w+8,p.h+8,14).stroke({color:0x55e4cb,width:5});outline.alpha=object.id===propsRef.current.selectedId?1:0;node.addChildAt(outline,0);highlights.current.set(object.id,outline);
     node.on("pointertap",()=>select.current(object.id));stage.addChild(node);
    }
    const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;instance.renderer.resize(w,h);const scale=Math.min(w/SIZE.width,h/SIZE.height);stage.scale.set(scale);stage.position.set((w-SIZE.width*scale)/2,(h-SIZE.height*scale)/2);};
    observer=new ResizeObserver(resize);observer.observe(root);resize();
   }catch{root.dataset.renderer="fallback";instance.destroy(true,{children:true,texture:false,textureSource:false});}
  };
  void start();
  return()=>{cancelled=true;observer?.disconnect();highlights.current.clear();app?.destroy(true,{children:true,texture:false,textureSource:false});};
 },[]);
 useEffect(()=>{for(const [id,g] of highlights.current)g.alpha=id===selectedId?1:0;},[selectedId]);
 return <div ref={host} className="pixi-home-canvas" aria-label="Interactive starter room" />;
}
