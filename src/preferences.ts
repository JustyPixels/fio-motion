export const locales=['pt-BR','en','es','fr','de','ja','zh-CN'] as const;
export type Locale=typeof locales[number];
export type PanelLayout={left:number;right:number;timeline:number;leftClosed:boolean;rightClosed:boolean};
export type Preferences={locale:Locale;updates:boolean;layouts:Record<string,PanelLayout>;seenVersion?:string;tourVersion?:string};
export const defaultLayout=():PanelLayout=>({left:270,right:300,timeline:250,leftClosed:false,rightClosed:false});
export function detectLocale(language=typeof navigator==='undefined'?'en':navigator.language):Locale{return locales.find(l=>l.toLowerCase()===language.toLowerCase())??locales.find(l=>l.split('-')[0]===language.split('-')[0])??'en';}
function readLayouts(value:unknown):Record<string,PanelLayout>{
  if(!value||typeof value!=='object'||Array.isArray(value))return {};
  const layouts:Record<string,PanelLayout>={};
  for(const [workspace,layout]of Object.entries(value)){
    if(!layout||typeof layout!=='object')continue;
    const candidate=layout as Partial<PanelLayout>,defaults=defaultLayout();
    const size=(key:'left'|'right'|'timeline')=>Number.isFinite(candidate[key])?Math.max(key==='timeline'?130:210,Math.min(key==='timeline'?500:480,candidate[key]!)):defaults[key];
    layouts[workspace]={left:size('left'),right:size('right'),timeline:size('timeline'),leftClosed:candidate.leftClosed===true,rightClosed:candidate.rightClosed===true};
  }
  return layouts;
}
export function readPreferences():Preferences{try{const p=JSON.parse(localStorage.getItem('fio.preferences')??'{}');return {locale:(window.puppet as any)?.testingLocale??(locales.includes(p.locale)?p.locale:detectLocale()),updates:p.updates===true,layouts:readLayouts(p.layouts),seenVersion:typeof p.seenVersion==='string'?p.seenVersion:undefined,tourVersion:typeof p.tourVersion==='string'?p.tourVersion:undefined};}catch{return {locale:detectLocale(),updates:false,layouts:{}};}}
export function writePreferences(p:Preferences){localStorage.setItem('fio.preferences',JSON.stringify(p));void window.puppet?.preferencesSave({locale:p.locale,updates:p.updates});}
