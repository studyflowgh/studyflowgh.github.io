import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await (await b.new_context(service_workers='block')).new_page()
    await pg.goto('http://localhost:8765/?dbg=1');await pg.wait_for_timeout(1500)
    await pg.evaluate("""()=>{const d=document.createElement('div');d.innerHTML='<img src="x:y" onerror="window.__p=1"><svg><image href="x:y" onerror="window.__p=2"/></svg>';document.body.appendChild(d);
      const s=document.createElement('script');s.textContent='window.__p=3';document.body.appendChild(s)}""")
    await pg.wait_for_timeout(800)
    print('injected code ran:', await pg.evaluate('()=>window.__p||null'))
    await b.close()
asyncio.run(main())
