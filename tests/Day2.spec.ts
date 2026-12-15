
import {test,expect,chromium} from '@playwright/test'

test('Launching a chromium Binary', async ()=>{
  console.log('this is first program')
let browser = await chromium.launch({
headless: false

});


let context1 = await browser.newContext();
let context2 = await browser.newContext();

let page1 = await context1.newPage();
let page2 = await context1.newPage();
await page1.goto('https://www.amazon.in/')
await page1.goto('https://www.flipkart.com/')


})

