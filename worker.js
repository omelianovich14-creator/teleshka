// Cloudflare Worker: тривоги + новини з Telegram
const CHANNELS=['kpszsu']; // офіційний канал Повітряних сил ЗСУ; можна додати інші
const KW=/пуск|ракет|шахед|бпла|балістик|загроз|ту-95|міг-31|калібр|кинджал|крилат/i;
export default {
  async fetch(req, env) {
    const u=new URL(req.url);
    const h={'Access-Control-Allow-Origin':'*','Cache-Control':'max-age=15'};
    if(u.pathname==='/alerts'){
      const r=await fetch('https://api.alerts.in.ua/v1/iot/active_air_raid_alerts_by_oblast.json?token='+env.TOKEN);
      return new Response(await r.text(),{headers:h});
    }
    if(u.pathname==='/news'){
      const out=[];
      for(const c of CHANNELS){
        const html=await (await fetch('https://t.me/s/'+c)).text();
        for(const p of html.split('tgme_widget_message_wrap').slice(1)){
          const m=p.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/); if(!m) continue;
          const text=m[1].replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').trim();
          if(!KW.test(text)) continue;
          const d=p.match(/datetime="([^"]+)"/), l=p.match(/data-post="([^"]+)"/);
          out.push({ch:c,text,date:d&&d[1],link:l&&'https://t.me/'+l[1]});
        }
      }
      out.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
      return new Response(JSON.stringify(out.slice(0,30)),{headers:{...h,'Content-Type':'application/json'}});
    }
    return new Response('ok',{headers:h});
  }
};
