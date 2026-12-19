import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block');pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/?dbg=1');await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{localStorage.clear()}");await pg.reload();await pg.wait_for_timeout(4200)
    await pg.evaluate("()=>{if(st.stage!=='intro'){st.stage='intro'}st.obPause=1;st.ob=0;render()}")
    n=7
    for i in range(n):
      await pg.evaluate(f"()=>{{st.ob={i};render()}}");await pg.wait_for_timeout(2600);await pg.screenshot(path=f'tests/shots/i{i}.png')
    await pg.evaluate("()=>{st.stage='name';render()}");await pg.wait_for_timeout(1500);await pg.screenshot(path='tests/shots/i_name.png')
    await pg.fill('#nm','Donxy');await pg.click('[data-act=name]');await pg.wait_for_timeout(1500);await pg.screenshot(path='tests/shots/i_lvl.png')
    await pg.click('[data-act=lvlshs]');await pg.wait_for_timeout(1500);await pg.screenshot(path='tests/shots/i_prog.png')
    print(n,errs);await b.close()
asyncio.run(main())
