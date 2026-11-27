import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
        pg=await c.new_page(); await pg.goto('file:///home/claude/shots/app.html'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='ui/m_top.jpg',type='jpeg',quality=92)
        f=pg.locator('#psy-red .ctxg figure').first; await f.scroll_into_view_if_needed(); await pg.wait_for_timeout(500)
        await pg.evaluate('scrollBy(0,-120)'); await pg.wait_for_timeout(400)
        await pg.screenshot(path='ui/m_tiles.jpg',type='jpeg',quality=92); print('tile box',await f.bounding_box())
        await f.tap(); await pg.wait_for_timeout(900)
        await pg.screenshot(path='ui/m_sheet.jpg',type='jpeg',quality=92)
        h=await pg.evaluate("document.querySelector('#sheet').outerHTML.slice(0,800)"); print(h)
        # try swipe via next button or keyboard
        nxt=await pg.evaluate("[...document.querySelectorAll('#sheet button, #sheet [class*=nx], #sheet [aria-label]')].map(e=>e.outerHTML.slice(0,120))"); print(nxt)
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(700)
        await pg.screenshot(path='ui/m_sheet2.jpg',type='jpeg',quality=92)
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(700)
        await pg.screenshot(path='ui/m_sheet3.jpg',type='jpeg',quality=92)
        await b.close()
asyncio.run(main())
