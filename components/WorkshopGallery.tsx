'use client';

import {useEffect,useState} from 'react';

const photos=[
  {src:'/site-assets/photos/atelier-lecture-enfants.webp',title:'Autour des livres',description:'Les enfants se retrouvent à Yaoundé pour lire, partager leurs découvertes et inventer ensemble.'},
  {src:'/site-assets/photos/rencontre-parents.webp',title:'Parents et enfants',description:'Les familles prennent part à l’aventure KIREX et prolongent le plaisir de lire à la maison.'},
  {src:'/site-assets/photos/benevole-kirex.webp',title:'La communauté KIREX',description:'Une bénévole accompagne un jeune lecteur dans ses découvertes.'},
];

export function WorkshopGallery(){
  const [active,setActive]=useState<number|null>(null);
  const current=active===null?null:photos[active];
  useEffect(()=>{
    if(active===null)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape')setActive(null);
      if(event.key==='ArrowRight')setActive(index=>index===null?null:(index+1)%photos.length);
      if(event.key==='ArrowLeft')setActive(index=>index===null?null:(index+photos.length-1)%photos.length);
    };
    window.addEventListener('keydown',onKey);
    return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener('keydown',onKey)};
  },[active]);
  const step=(amount:number)=>setActive(index=>index===null?null:(index+amount+photos.length)%photos.length);
  return <>
    <div className="archive-photo-grid">
      {photos.map((photo,index)=><button className={`workshop-gallery-card gallery-card-${index+1}`} key={photo.src} type="button" onClick={()=>setActive(index)} aria-label={`Voir en plein écran : ${photo.title}`}>
        <img src={photo.src} alt="" loading="lazy"/>
        <span className="gallery-card-caption"><strong>{photo.title}</strong><small>Ouvrir la photo ↗</small></span>
      </button>)}
    </div>
    {current&&<div className="workshop-lightbox" role="dialog" aria-modal="true" aria-label={`Photo ${active!+1} sur ${photos.length} : ${current.title}`} onClick={event=>{if(event.target===event.currentTarget)setActive(null)}}>
      <button className="workshop-lightbox-close" type="button" onClick={()=>setActive(null)} aria-label="Fermer la visionneuse">×</button>
      <button className="workshop-lightbox-arrow previous" type="button" onClick={()=>step(-1)} aria-label="Photo précédente">‹</button>
      <figure className="workshop-lightbox-figure"><img src={current.src} alt={current.title}/><figcaption><span>{String(active!+1).padStart(2,'0')} / {String(photos.length).padStart(2,'0')}</span><div><strong>{current.title}</strong><p>{current.description}</p></div></figcaption></figure>
      <button className="workshop-lightbox-arrow next" type="button" onClick={()=>step(1)} aria-label="Photo suivante">›</button>
    </div>}
  </>;
}
