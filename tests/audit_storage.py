import asyncio, json
from playwright.async_api import async_playwright
# SF-04 check: 40 long chats with drawings (about 15 MB), then a new task. After a reload, both must still be there.
SETUP = """()=>{const D=getD();Object.assign(D,{name:'Ama',adult:true,level:'uni',setupDone:true,introSeen:true,tourDone:true,howtoSeen:true,installSeen:true,
 subs:['Physics'],classes:[{id:1,d:0,s:'08:00',e:'10:00',sub:'Physics',room:'LT 2'}]});save()}"""
FILL = """()=>{const D=getD();const ans='The answer is explained step by step. '.repeat(70);
  const svg='<svg>'+'<path d="M0 0L10 10"/>'.repeat(3000)+'</svg>';
  D.chats=Array.from({length:40},(_,i)=>({id:'c'+i,at:Date.now()-i*1000,title:'Question '+i,msgs:Array.from({length:80},(_,k)=>({w:k%2?'ai':'me',t:k%2?ans:'Explain topic '+k,...(k%20===1?{svg}:{})}))}));
  save();return Math.round(JSON.stringify(D.chats).length/1048576*10)/10}"""
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); ctx = await b.new_context(service_workers='block'); pg = await ctx.new_page()
    await pg.goto('http://localhost:8765/?dbg=1'); await pg.wait_for_timeout(800); await pg.evaluate(SETUP)
    await pg.goto('http://localhost:8765/?dbg=1'); await pg.wait_for_timeout(2500)
    mb = await pg.evaluate(FILL); await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{const D=getD();D.tasks.push({id:9,title:'Assignment due Friday',sub:'Physics',due:'2026-12-20',done:false});save()}")
    await pg.wait_for_timeout(500)
    blob = await pg.evaluate("()=>Math.round((localStorage.getItem('studyflow.v1')||'').length/1024)")
    warn = await pg.evaluate("()=>!!document.querySelector('#notif.show')")
    await pg.goto('http://localhost:8765/?dbg=1'); await pg.wait_for_timeout(3000)
    r = await pg.evaluate("()=>({task:getD().tasks.some(t=>t.title==='Assignment due Friday'),chats:getD().chats.length,drawings:getD().chats.reduce((n,c)=>n+c.msgs.filter(m=>m.svg).length,0)})")
    print(json.dumps({'chatsMB': mb, 'localStorageKB': blob, 'warningShown': warn, 'afterReload': r}))
    await b.close()
asyncio.run(main())
