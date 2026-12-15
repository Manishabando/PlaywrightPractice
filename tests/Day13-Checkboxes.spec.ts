/*

Checkbox:
--------------
<input>
type=checkbox

check()
uncheck()
click()

checked()

radio:
---------------
type='radio'

operations:
check()
click()


identification:
===================
getByRole()
getByLabel()
css
xpath
testid
*/

import {test,expect} from '@playwright/test'

 test('Handling checkboxes ' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.getByRole('checkbox',{name:'Sunday'}).check();
    

    await page.getByRole('radio',{name:'Male',exact:true}).check();


 })