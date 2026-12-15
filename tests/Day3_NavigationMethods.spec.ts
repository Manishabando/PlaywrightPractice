/*

Navigation methods

page.goto()
page.goback()
page.goForword()
page.reload()

*/

import {test, expect} from '@playwright/test'

//page.got(url)
//page.goto(url,options)
//page.goto(url,{})

test('Test1' , async ({page}) =>{

let response = await page.goto('https://www.flipkart.com/' , {
// timeout:10_000,
waitUntil:'load', //wait till entire page loads
timeout:10_000 // 

});

console.log(response?.status()) //


//goforword

//goback
await page.goto('https://www.amazon.com/', {waitUntil:'load'})

await page.goBack({waitUntil:'load'})

await page.goForward();

await page.reload();

//information methods - we get the info or extract the info from browser
//page.title()

let pageTitle:string= await page.title();
console.log('Page title is' ,pageTitle)

expect(pageTitle).toContain('Amazon.com')



})

