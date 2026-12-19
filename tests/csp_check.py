import asyncio
from playwright.async_api import async_playwright
SEED="""()=>{const D=getD();Object.assign(D,{name:'Ama',adult:true,level:'uni',setupDone:true,introSeen:true,tourDone:true,howtoSeen:true,installSeen:true,
 subs:['Physics','Chemistry'],classes:[{id:1,d:0,s:'08:00',e:'10:00',sub:'Physics',room:'LT 2'}],tasks:[{id:2,title:'Lab report',sub:'Physics',due:'2026-12-20',done:false}]});save();location.reload()}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=await ctx.new_page()
    errs=[];viol=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
    pg.on('console',lambda m:(viol.append(m.text[:160]) if 'Content Security Policy' in m.text or 'Refused' in m.text else None))
    await pg.goto('http://localhost:8765/?dbg=1&fest=christmas');await pg.wait_for_timeout(800)
    await pg.evaluate(SEED);await pg.wait_for_timeout(4000)
    for t in ['home','plan','donxy','learn','me']:
      await pg.evaluate(f"()=>{{try{{go('{t}')}}catch(e){{}}}}");await pg.wait_for_timeout(900)
    # PDF export uses the self-hosted jsPDF
    ok=await pg.evaluate("async()=>{try{const J=await loadJsPdf();const d=new J();d.text('Hello',10,10);return d.output('blob').size>100}catch(e){return 'ERR '+e.message}}")
    print('pdf:',ok)
    print('errors:',errs)
    print('csp:',[v for v in viol if 'gstatic' not in v and 'fonts.g' not in v][:8])
    await b.close()
asyncio.run(main())
