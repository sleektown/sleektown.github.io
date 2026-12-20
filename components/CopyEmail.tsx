'use client';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { profile } from '@/data/site';
export function CopyEmail(){
  const [status,setStatus]=useState<'idle'|'copied'|'error'>('idle');
  const copy=async()=>{
    try{
      if(!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(profile.email);
      setStatus('copied');
    }catch{
      setStatus('error');
    }
    setTimeout(()=>setStatus('idle'),3000);
  };
  return <><button className="btn copy" type="button" onClick={copy} aria-label="Copy email address">{status==='copied'?<Check size={18}/>:<Copy size={18}/>} {status==='copied'?'Copied':status==='error'?'Could not copy':'Copy email'}</button><span className="sr-only" role="status">{status==='copied'?'Email copied':status==='error'?'Could not copy email. Use the email link instead.':''}</span></>;
}
