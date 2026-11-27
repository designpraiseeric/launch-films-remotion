import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1440,'height':900},device_scale_factor=2)
        await pg.goto('file:///home/claude/shots/app.html'); await pg.wait_for_timeout(1500)
        boxes={}
        q=pg.locator('#q'); await q.scroll_into_view_if_needed()
        par=pg.locator('#q').locator('xpath=..')
        await par.screenshot(path='ui/q_0.png'); 
        await q.click()
        for i,ch in enumerate('Deakins'):
            await q.type(ch); await pg.wait_for_timeout(120); await par.screenshot(path=f'ui/q_{i+1}.png')
        await pg.wait_for_timeout(800)
        await pg.screenshot(path='ui/after_filter.jpg',type='jpeg',quality=92)
        vis=await pg.evaluate("[...document.querySelectorAll('article')].filter(a=>a.offsetParent!==null && getComputedStyle(a).display!=='none').map(a=>a.id||a.querySelector('h3')?.textContent).slice(0,20)")
        print('visible articles after filter',vis)
        await q.fill(''); await pg.wait_for_timeout(500)
        # teal pieces
        t=pg.locator('#psy-teal'); await t.scroll_into_view_if_needed()
        await pg.locator('#psy-teal .sw').scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
        await pg.locator('#psy-teal .sw').screenshot(path='ui/teal_sw.png')
        bb=await pg.locator('#psy-teal .sw').bounding_box(); s3=await pg.locator('#psy-teal .sw .s').nth(2).bounding_box(); boxes['teal_sw']=bb; boxes['teal_s3']=s3
        await pg.locator('#psy-teal .sw .s').nth(2).click(); await pg.wait_for_timeout(200)
        await pg.locator('#toast').screenshot(path='ui/toast.png'); boxes['toast']=await pg.locator('#toast').bounding_box()
        craft=pg.locator('#psy-teal p:has-text("Craft")').first
        try:
            await craft.screenshot(path='ui/teal_craft.png')
        except Exception as e: print('craft',e)
        # auteur deakins card
        d=pg.locator('article:has(h3:has-text("Roger Deakins"))').first
        try:
            await d.scroll_into_view_if_needed(); await d.screenshot(path='ui/deakins.png'); boxes['deakins']=await d.bounding_box()
        except Exception as e: print('deak',e)
        # ref tile hover close
        ref=pg.locator('figure.tile:has(.rtag)').first
        await ref.scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
        boxes['ref']=await ref.bounding_box()
        await pg.screenshot(path='ui/r_view.jpg',type='jpeg',quality=92)
        await ref.hover(); await pg.wait_for_timeout(700)
        await pg.screenshot(path='ui/r_hover.jpg',type='jpeg',quality=92)
        boxes['ref_hover']=await ref.bounding_box()
        rf=ref.get_by_text('Real frames').first
        try: boxes['realframes']=await rf.bounding_box()
        except Exception as e: print('rf',e)
        json.dump(boxes,open('ui/boxes.json','w'),indent=1); print(json.dumps(boxes))
        await b.close()
asyncio.run(main())
