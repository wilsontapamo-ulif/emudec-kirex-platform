'use client';

import {useEffect,useState} from 'react';

export function BrandLoader(){
  const [visible,setVisible]=useState(true);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setVisible(false);return}
    let removal:number|undefined;
    const finish=()=>{removal=window.setTimeout(()=>setVisible(false),850)};
    if(document.readyState==='complete')removal=window.setTimeout(()=>setVisible(false),1050);
    else window.addEventListener('load',finish,{once:true});
    return()=>{window.removeEventListener('load',finish);if(removal)window.clearTimeout(removal)};
  },[]);
  if(!visible)return null;
  return <div className="brand-loader" aria-hidden="true"><div className="loader-art"><span className="loader-halo"/><span className="loader-ring"/><img src="/site-assets/emudec-logo.webp" alt=""/><span className="loader-line"/><span className="loader-caption">ÉMUDEC · Ensemble pour l’enfance</span></div></div>
}
