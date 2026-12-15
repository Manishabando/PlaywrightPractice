/*

Information retrival methods:
================================
1)textcontent() - it will return text content which is there in html rep.
2)innerText() -  it will retrieve the visible text from website.
3)innerHTML() - it will retrieve all the inner html code.

4)InputValue() - retrieve the filled values.



*/

import {test,expect} from '@playwright/test'

//  test('Actions ' , async ({page}) => {

//     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

//     let textContentoutput= await page.locator('#singleFileForm').textContent()

//     let innerTextoutput= await page.locator('#singleFileForm').innerText()

//     let innerHTMLoutput= await page.locator('#singleFileForm').innerHTML()

//    console.log(textContentoutput);
//    console.log(innerTextoutput);
//    console.log(innerHTMLoutput);

// })


 test('Retrieve InputValues ' , async ({page}) => {

    await page.goto('https://www.saucedemo.com/')

    let nameinput = await page.getByPlaceholder('Username')
     await nameinput.fill('Manisha Bando')
     let output = await nameinput.inputValue()
     console.log(output)
     
    })