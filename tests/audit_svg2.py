import asyncio
from playwright.async_api import async_playwright
# The real pipeline: cleanSvg() -> svgOk() -> svgFit(), as imgMake() runs it on a model's reply.
SH = '<rect width="9" height="9"/>' * 6
V = {
 'image-onerror (quoted)': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><image href="x:y" onerror="(window.__s=window.__s||[]).push(1)"/>{SH}</svg>',
 'img-onerror (quoted)': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><img src="x" onerror="(window.__s=window.__s||[]).push(2)"/>{SH}</svg>',
 'img, handler rebuilt by tag removal': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><img src="x" o<image a="b">nerror="(window.__s=window.__s||[]).push(3)"/>{SH}</svg>',
 'script rebuilt by removal': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><scr<script>x</script>ipt>(window.__s=window.__s||[]).push(4)</script>{SH}</svg>',
}
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); pg = await (await b.new_context(service_workers='block')).new_page()
    await pg.goto('http://localhost:8765/?dbg=1'); await pg.wait_for_timeout(1500)
    for k, s in V.items():
      r = await pg.evaluate("(s)=>{const c=cleanSvg(s);const ok=!!c&&svgOk(c);if(ok)svgFit(c);return {kept:!!c,ok}}", s)
      await pg.wait_for_timeout(800); print(k, r)
    print('handlers that ran:', await pg.evaluate("()=>window.__s||[]"))
    await b.close()
asyncio.run(main())
