import { readFile } from 'node:fs/promises'
const BASE='/dsh-plugins/preschool-literature-desk'
export function normalizeDoi(value){
  let v=String(value||'').trim();try{v=decodeURIComponent(v)}catch{}
  v=v.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'').replace(/^doi\s*:\s*/i,'').trim()
  if(!/^10\.\d{4,9}\/\S+$/i.test(v)||v.length>250)throw new Error('请输入 DOI 或 doi.org 链接，例如 10.1111/cdev.13730')
  return v
}
const plain=v=>String(v||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/\s+/g,' ').trim()
export async function lookupDoi(value){
  const doi=normalizeDoi(value)
  const res=await fetch('https://api.crossref.org/works/'+encodeURIComponent(doi),{signal:AbortSignal.timeout(20000),headers:{Accept:'application/json','User-Agent':'PreschoolLiteratureDesk/2.0 (local educational workbench)'}})
  if(!res.ok)throw new Error(res.status===404?'Crossref 未找到此 DOI。可改用 PDF 导入。':'文献信息服务暂时不可用（'+res.status+'），请稍后重试。')
  const m=(await res.json()).message
  if(!m?.title?.[0])throw new Error('没有获取到题名，请改用 PDF 导入。')
  const abstract=plain(m.abstract)
  return {title:plain(m.title[0]),authors:(m.author||[]).map(a=>[a.given,a.family].filter(Boolean).join(' ')||a.name||'').filter(Boolean).join(', '),year:String((m['published-print']||m['published-online']||m.published||{})['date-parts']?.[0]?.[0]||''),source:plain(m['container-title']?.[0]),doi,url:'https://doi.org/'+doi,volume:String(m.volume||''),issue:String(m.issue||''),pages:String(m.page||''),articleNumber:String(m['article-number']||''),publicationType:m.type||'',authorParts:(m.author||[]).map(a=>({given:a.given||'',family:a.family||'',name:a.name||''})),material:abstract?'摘要：'+abstract:'',importInfo:abstract?'DOI · Crossref 摘要':'DOI · 仅题录，需补 PDF',metadataSource:'Crossref',importedAt:new Date().toISOString()}
}
export function applyImports(ctx){
  for(const name of ['pdf.mjs','pdf.worker.mjs'])ctx.effect(()=>ctx.webServer.register({kind:'exact',path:BASE+'/'+name,handler:async(req,res)=>{
    if(req.method!=='GET'){res.writeHead(405);res.end();return}
    try{const buf=await readFile(new URL('./vendor/'+name,import.meta.url));res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-cache'});res.end(buf)}catch{res.writeHead(500);res.end('PDF reader unavailable')}
  }}),'preschool-literature-desk: '+name)
  ctx.effect(()=>ctx.webServer.register({kind:'exact',path:BASE+'/doi',handler:async(req,res)=>{
    const send=(status,v)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(v))}
    if(req.method!=='POST'){send(405,{error:'只接受 POST'});return}
    const rejection=ctx.connection.requestRejection({headers:req.headers});if(rejection!==undefined){send(rejection,{error:'请从 Harness 工作台使用'});return}
    try{let data='';for await(const chunk of req){data+=chunk;if(data.length>4096)throw new Error('DOI 输入过长')};send(200,{ok:true,article:await lookupDoi(JSON.parse(data).doi)})}catch(e){send(400,{ok:false,error:e.message||'DOI 查询失败，请重试'})}
  }}),'preschool-literature-desk: DOI metadata')
}
