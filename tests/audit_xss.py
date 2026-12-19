import asyncio, json
from playwright.async_api import async_playwright
# Stored-XSS sweep: puts an HTML payload in every user/AI text field, renders the screens, and reports which payloads ran.
P = lambda f: f'XSS<img src=x onerror="(window.__x=window.__x||[]).push(\'{f}\')">'
SEED = """(P)=>{const D=getD();const now=Date.now();Object.assign(D,{name:'Ama',adult:true,level:'uni',setupDone:true,introSeen:true,tourDone:true,howtoSeen:true,installSeen:true,dm:1,
 subs:[P('sub'),'Physics'],
 classes:[{id:1,d:(new Date().getDay()+6)%7,s:'00:05',e:'23:55',sub:P('classsub'),room:P('room')}],
 tasks:[{id:2,title:P('task'),sub:P('tasksub'),due:new Date().toISOString().slice(0,10),done:false}],
 memory:[{t:P('memory'),at:now}],
 savedVids:[{id:'abc',title:P('vidtitle'),ch:P('vidch'),th:'x'}],
 notes:[{id:now,kind:'class',course:P('notecourse'),at:now,dur:60,parts:[],status:'done',md:'# '+P('notemd')+'\\n- '+P('notebullet'),title:P('notetitle')}],
 chats:[{id:'c1',at:now,title:P('chattitle'),msgs:[{w:'me',t:P('chatme')},{w:'ai',t:'Here: '+P('chatai')+'\\n**'+P('chatbold')+'**',q:P('chatq')}]}]});
 save();location.reload()}"""
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    await pg.goto('http://localhost:8765/?dbg=1'); await pg.wait_for_timeout(800)
    await pg.evaluate(SEED, None) if False else None
    await pg.evaluate("(src)=>{window.P=eval(src)}", "f=>`XSS<img src=x onerror=\"(window.__x=window.__x||[]).push('${f}')\">`")
    await pg.evaluate("()=>{const s=" + json.dumps(SEED) + ";eval(s)(window.P)}")
    await pg.wait_for_timeout(4500)
    async def tab(t):
      await pg.evaluate(f"()=>{{try{{go('{t}')}}catch(e){{}}}}"); await pg.wait_for_timeout(700)
    async def act(a):
      await pg.evaluate(f"()=>{{const el=document.querySelector('[data-act=\"{a}\"]');if(el)el.click()}}"); await pg.wait_for_timeout(600)
    seen=set()
    async def snap():
      for f in await pg.evaluate("()=>[...document.documentElement.innerHTML.matchAll(/push\\(['\"]?(?:&#39;|')?([a-z]+)/g)].map(m=>m[1])"):
        seen.add(f)
    visited = []
    for t in ['home', 'plan', 'learn', 'me', 'donxy']:
      await tab(t); visited.append(t); await snap()
      for a in ['chathist', 'notesopen', 'nlist', 'totasks', 'editsubs', 'lvsaved', 'mall', 'mcompare', 'ollist']:
        await act(a); visited.append(t + ':' + a); await snap()
        await pg.evaluate("()=>{try{closeSheet()}catch(e){}}")
    # open the stored chat (re-renders AI text through fmt)
    await pg.evaluate("()=>{try{go('donxy');chatOpen('c1')}catch(e){}}"); await pg.wait_for_timeout(1200); await snap()
    for pl in ['plan']:
      for pt in ['time', 'week', 'tasks', 'tt', 'prog']:
        await pg.evaluate(f"()=>{{try{{st.ptab='{pt}';go('plan')}}catch(e){{}}}}"); await pg.wait_for_timeout(500)
    # Me sheets (memory list, data)
    await pg.evaluate("()=>{try{go('me')}catch(e){}}"); await pg.wait_for_timeout(500)
    for s in ['mem', 'memory', 'data', 'dx', 'donxy']:
      await pg.evaluate(f"()=>{{try{{const el=document.querySelector('[data-sheet=\"{s}\"],[data-me=\"{s}\"]');if(el)el.click()}}catch(e){{}}}}"); await pg.wait_for_timeout(500)
    await snap(); print('fields rendered on screen:', sorted(seen))
    ran = await pg.evaluate("()=>window.__x||[]")
    shown = await pg.evaluate("()=>document.documentElement.innerHTML.split('XSS').length-1")
    print('payloads executed:', sorted(set(ran)))
    print('escaped payload text occurrences in DOM:', shown)
    print('page errors:', errs[:5])
    await b.close()
asyncio.run(main())
