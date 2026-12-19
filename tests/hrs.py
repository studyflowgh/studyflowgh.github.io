import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block');pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/?dbg=1');await pg.wait_for_timeout(1200)
    await pg.evaluate("""()=>{const D=getD();Object.assign(D,{name:'Donxy',adult:true,level:'uni',introSeen:true,howtoSeen:true,mode:'clay',dm:1,faith:'christian',subs:['C++','Calculus'],hours:{wd:[990,1260],we:[600,1020]}});delete D.setupDone;save();location.reload()}""")
    await pg.wait_for_timeout(3500)
    await pg.evaluate("()=>{st.stage='setup';st.sstep=2;render();document.querySelector('.view').scrollTop=0}");await pg.wait_for_timeout(900)
    await pg.evaluate("()=>{const h=document.querySelector('h2');[...document.querySelectorAll('h2')].find(x=>/study hours/i.test(x.textContent)).scrollIntoView()}");await pg.wait_for_timeout(500)
    await pg.screenshot(path='tests/shots/h1.png')
    await pg.click('[data-hpre="300-480"]');await pg.wait_for_timeout(700)
    await pg.click('#h6on',force=True);await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{document.querySelector('.view').scrollTop+=520}");await pg.wait_for_timeout(500)
    await pg.screenshot(path='tests/shots/h2.png')
    print(await pg.evaluate("()=>[...document.querySelectorAll('.hrs-pre .on')].map(b=>b.textContent)"),errs);await b.close()
asyncio.run(main())
