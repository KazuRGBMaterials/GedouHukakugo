// Presentation only; retain original text. Prefer punctuation, never break before closing marks.
export function formatDialogue(text,limit=22){
 const out=[];const end=/[。！？!?]/,closer=/[」』）】、。！？!?…]/,opener=/[「『（【]/;
 for(const original of String(text??'').split('\n')){const chars=Array.from(original);let at=0;while(chars.length-at>limit){let cut=at+limit,preferred=-1;for(let i=at+Math.floor(limit*.55);i<=cut;i++)if(end.test(chars[i-1])&&!closer.test(chars[i]||''))preferred=i;if(preferred<0)for(let i=at+Math.floor(limit*.7);i<=cut;i++)if(/[、　 ]/.test(chars[i-1]))preferred=i;if(preferred>at)cut=preferred;while(cut<chars.length&&closer.test(chars[cut]))cut++;while(cut>at+1&&opener.test(chars[cut-1]))cut--;if(cut<=at)cut=at+limit;out.push(chars.slice(at,cut).join(''));at=cut;}out.push(chars.slice(at).join(''));}
 return out.join('\n');
}
