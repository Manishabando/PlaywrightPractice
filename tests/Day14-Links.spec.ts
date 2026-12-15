/*
Links:

<a>
getByRole('link',{name:'login'})
cc=>#id
xpath
.getByTestId()

Operations:
click()
dblclick()
click({button:'right'})
click({force:true})- diable the auto waiting


*/

import {test,expect} from '@playwright/test'

 test('Handling links' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#crosscol').getByRole('link',{'name':'Home',exact:true}).click()
    console.log(await page.locator('#crosscol').getByRole('link',{'name':'Home',exact:true}).getAttribute('href'))

    console.log(await page.locator('#crosscol').getByRole('link').allInnerTexts())

    })