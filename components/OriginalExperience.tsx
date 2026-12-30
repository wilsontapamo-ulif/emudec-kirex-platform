import Script from 'next/script';
import {educationExperienceHtml, homeExperienceHtml} from '@/lib/original-experience';

export function OriginalExperience({placement='education'}:{placement?:'education'|'home'}){const html=placement==='home'?homeExperienceHtml:educationExperienceHtml;return <><div dangerouslySetInnerHTML={{__html:html}}/><Script src="/site-assets/experience.js" strategy="afterInteractive"/></>}
