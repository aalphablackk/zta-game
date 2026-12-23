"use client";
import { useState } from "react";
import type { SceneControl, ControlMove } from "../engine/sceneControls";

export function SceneControls({control,onSelect}: {control:SceneControl;onSelect:(move:ControlMove)=>void}) {
  const [value,setValue]=useState(control.kind==="value"?control.min:0);
  const [ordering,setOrdering]=useState<number[]>([]);
  const [showMemory,setShowMemory]=useState(true);
  const [allocation,setAllocation]=useState<number[]>(control.kind==="allocation"?control.labels.map(()=>0):[]);
  if(control.kind==="value") return <>
    <label htmlFor="scene-value">{control.label}: {value}</label>
    <input id="scene-value" type="range" min={control.min} max={control.max} step={1} value={value} onChange={e=>setValue(Number(e.target.value))}/>
    <button className="zg-primary zg-wide" onClick={()=>onSelect({value})}>Confirm value</button>
  </>;
  if(control.kind==="order") return <>
    {control.memory&&showMemory?<><p>Memorise: {control.target.map(i=>control.items[i]).join(" → ")}</p><button className="zg-primary zg-wide" onClick={()=>setShowMemory(false)}>Ready</button></>:<>
      <p aria-live="polite">Your order: {ordering.map(i=>control.items[i]).join(" → ")||"Choose the first item"}</p>
      {control.items.map((label,index)=><button key={index} className="zg-secondary zg-wide" disabled={ordering.includes(index)} onClick={()=>setOrdering(list=>[...list,index])}>{label}</button>)}
      <button className="zg-secondary" disabled={!ordering.length} onClick={()=>setOrdering(list=>list.slice(0,-1))}>Undo last</button>
      <button className="zg-primary zg-wide" disabled={ordering.length!==control.items.length} onClick={()=>onSelect({ordering})}>Confirm order</button>
    </>}
  </>;
  const total=allocation.reduce((sum,n)=>sum+n,0);
  return <>
    <p>Allocate exactly {control.total} units. Allocated: {total}.</p>
    {control.labels.map((label,index)=><div key={label}><label htmlFor={"alloc-"+index}>{label}</label>
      <input id={"alloc-"+index} type="number" min={0} max={control.total} step={1} value={allocation[index]} onChange={event=>{const amount=Math.min(control.total,Math.max(0,Math.trunc(Number(event.target.value)||0)));setAllocation(list=>list.map((n,i)=>i===index?amount:n));}}/></div>)}
    <button className="zg-primary zg-wide" disabled={total!==control.total} onClick={()=>onSelect({allocation})}>Confirm allocation</button>
  </>;
}
