import { test, expect } from "@playwright/test";
test("DZD persists through product, bag and checkout",async({page})=>{
 await page.goto('/product/bias-gown');
 await page.getByLabel('Display currency').selectOption('DZD');
 await expect(page.locator('.details')).toContainText(/DZD\s*192,000/);
 await page.getByRole('button',{name:'M',exact:true}).click();
 await page.getByText('Add to bag').click();
 await page.getByLabel('Increase quantity').click();
 await expect(page.locator('h3')).toContainText(/DZD\s*384,000/);
 await page.reload();
 await page.getByText("Demo checkout").click();
 await expect(page.locator("h3")).toContainText(/DZD\s*384,000/);
});
test("hover magnifies the image and pointer exit restores the crop",async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/product/bias-gown');
 const img=page.locator('.zoom img');
 await img.hover();
 await expect(img).toHaveCSS('transform',/matrix\(1\.75/);
 await page.mouse.move(0,0);
 await expect(img).toHaveCSS('transform','none');
});
