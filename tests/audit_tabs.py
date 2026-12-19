import asyncio, json
from playwright.async_api import async_playwright
# (1) Old chats inside the localStorage blob move to IndexedDB. (2) Two open tabs don't overwrite each other (SF-18).
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); ctx = await b.new_context(service_workers='block')
    a = await ctx.new_page(); await a.goto('http://localhost:8765/manifest.webmanifest'); await a.wait_for_timeout(300)
    # an older version's data: chats inside the blob
    await a.evaluate("""()=>{localStorage.setItem('studyflow.v1',JSON.stringify({v:1,name:'Ama',adult:true,level:'uni',setupDone:true,introSeen:true,tourDone:true,howtoSeen:true,installSeen:true,
      subs:['Physics'],classes:[],tasks:[],chats:[{id:'old1',at:1,title:'Old chat',msgs:[{w:'me',t:'hi'},{w:'ai',t:'hello'}]}]}))}""")
    await a.goto('http://localhost:8765/?dbg=1'); await a.wait_for_timeout(2500)
    mig = await a.evaluate("()=>({chats:getD().chats.length,blobHasChats:(localStorage.getItem('studyflow.v1')||'').includes('Old chat')})")
    await a.goto('http://localhost:8765/?dbg=1'); await a.wait_for_timeout(2500)
    mig['afterReload'] = await a.evaluate("()=>getD().chats.map(c=>c.title)")
    bpg = await ctx.new_page(); await bpg.goto('http://localhost:8765/?dbg=1'); await bpg.wait_for_timeout(2500)
    await a.evaluate("()=>{const D=getD();D.tasks.push({id:1,title:'Task from tab A',sub:'Physics',due:'2026-12-20',done:false});save()}"); await a.wait_for_timeout(600)
    await bpg.evaluate("()=>{const D=getD();D.subs.push('Chemistry');save()}"); await bpg.wait_for_timeout(600)
    await a.goto('http://localhost:8765/?dbg=1'); await a.wait_for_timeout(2500)
    tabs = await a.evaluate("()=>({task:getD().tasks.some(t=>t.title==='Task from tab A'),chem:getD().subs.includes('Chemistry')})")
    print(json.dumps({'migration': mig, 'twoTabs': tabs}))
    await b.close()
asyncio.run(main())
