/*
Attributes value pairs
type='text'
id='username'
role='textbox'

1) getByRole()

It will identify element by using role and its accesssiable name

syntax:
page.getByRole(role,options)

Role- what type of element it is,

html- role
button - button
<a> - link
input/textarea - textbox
checkbox-checkbox
h1 to h6 - heading
image- img

select- listbox

-1)text
-2) Area label
-3)form label

2)getByText()
3)getByLabel()
4)getByPlaceholder()
5)getByAltText()
6)getByTitle()
7)getBtTestId()


*/


import {test,expect} from '@playwright/test'

test('getByRole', async ({page}) => {
     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
     await page.getByRole('button',{name:'Primary Action', exact:true}).click()

     //element visible, stable,enabled,recieves events


     //await page.getByRole('button',{name:'/Primary/'}).click()
     //await page.getByRole('button',{name:'/Primary/i'}).click() - i is added to make case insensitive
    //await page.getByRole('button',{name:'/^Primary/'}).click() - ^ carrot check with start, 
    //await page.getByRole('button',{name:'/Actions$/'}).click() - $ used to check text ending with.
    
    await page.getByRole('textbox', {name:'Username'}).fill('Manisha')

    await page.getByRole('link', {name:'Home',exact:true}).first().click()


})

