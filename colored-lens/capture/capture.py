import asyncio
from playwright.async_api import async_playwright
U='file:///home/claude/shots/app.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1440,'height':900},device_scale_factor=2)
        await pg.goto(U); await pg.wait_for_timeout(1500)
        async def snap(name, el=None, **kw):
            try:
                if el: 
                    loc=pg.locator(el).first; await loc.scroll_into_view_if_needed(); await pg.wait_for_timeout(400)
                    await loc.screenshot(path=f'ui/{name}.jpg',type='jpeg',quality=92,**kw)
                else: await pg.screenshot(path=f'ui/{name}.jpg',type='jpeg',quality=92,**kw)
                print('ok',name)
            except Exception as e: print('FAIL',name,str(e)[:150])
        await snap('hero')
        await snap('redhead','#psy-red .hd')
        await snap('redcard','#psy-red')
        # milieu grid in red card
        await snap('red_ctx','#psy-red .ctxg')
        await pg.locator('#psy-red .ctxg figure').first.hover(); await pg.wait_for_timeout(700)
        await snap('red_ctx_hover','#psy-red .ctxg')
        await snap('extension','#extension')
        await snap('extgrid','#extg')
        await snap('castchips','#castchips')
        # reference grid in red card: second ctxg-ish block
        grids=pg.locator('#psy-red .ctxh')
        n=await grids.count(); print('ctxh in red',n)
        await snap('stats','#stats')
        await snap('toc','#toc')
        for h in ['psychology','palettes','narrative','auteurs','tech','skin']:
            await snap('h_'+h, f'#{h} h2')
        # filter
        await pg.evaluate('scrollTo(0,0)')
        q=pg.locator('#q'); await q.scroll_into_view_if_needed(); await q.click()
        for i,ch in enumerate('Deakins'):
            await q.type(ch); await pg.wait_for_timeout(250); await snap(f'filter_{i}')
        await pg.wait_for_timeout(600); await snap('filter_done')
        await q.fill(''); await pg.wait_for_timeout(500)
        await snap('tealcard','#psy-teal')
        sw=pg.locator('#psy-teal .sw .s').nth(2); await sw.scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
        await snap('teal_view'); bb=await sw.bounding_box(); print('swatch box',bb)
        await sw.click(); await pg.wait_for_timeout(250); await snap('teal_toast')
        await snap('palcard','#palettes article')
        t=pg.get_by_text('Interpretations').first
        try:
            await t.scroll_into_view_if_needed(); await pg.wait_for_timeout(300); await snap('interp_view'); print('interp box',await t.bounding_box())
        except Exception as e: print('interp fail',e)
        await snap('narrcard','#narrative article')
        # ref tile hover + click
        ref=pg.locator('figure.tile:has(.rtag)').first
        try:
            await ref.scroll_into_view_if_needed(); await pg.wait_for_timeout(400); await snap('ref_view'); print('ref box',await ref.bounding_box())
            await ref.hover(); await pg.wait_for_timeout(700); await snap('ref_hover'); 
            await ref.click(); await pg.wait_for_timeout(800); await snap('ref_click')
        except Exception as e: print('ref fail',e)
        await b.close()
        # mobile
        m=await b.__class__  if False else None
asyncio.run(main())
