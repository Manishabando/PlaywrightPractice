/*

CSS will have many syntax


1)id-  when an element is having id attribute,

page.locator('#id')
#id
#yuyoo

2) class- group of elements 
.classname

3) Attribute syntax- [attribute='attributevalue']
tagname[id='username']
tagname[pass='password']
[id*='password'] - part of the text


4)Combining 
[type='username][age='12']

5)

*/

import {test,expect} from '@playwright/test'

test('Css selector using ID' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.locator('#username').fill('manisha')

    
    })

    test('Css selector using Class' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     let numberofCards = await page.locator('.card').count()

     console.log(numberofCards)

    
    })

    //await page.locator('td':text('Amit'))

    /*

    Relational Locators
    :
    1)Descendents - space - childern + childerns child
    2)Child - > - using this mark we can get only the child of current node

    3)Adjacent Sibling -  + [for="textarea"]+textarea
    4)Following sibling-  ~ [for="gender"] ~ div 

    Syntax:
    firstchild - currentnode:first-child
    lastchild- currentnode:last-child
    nth child -current:nth-child(2)
     
    tr:nth-child(2) td:first-child
    td:nth-child(2) td:last-child
    td:nth-child(2) td:nth-child(2)

*/
   // text locators- extensions on top pd playwright

    test('Css select using text ' , async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    await page.locator('td:text("Learn Selenium")')
    
})

