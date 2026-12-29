import Script from 'next/script';
import {originalExperienceHtml} from '@/lib/original-experience';

export function OriginalExperience(){return <><div dangerouslySetInnerHTML={{__html:originalExperienceHtml}}/><Script src="/site-assets/experience.js" strategy="afterInteractive"/></>}
