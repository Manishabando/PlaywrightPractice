/*

Button- perform actions
Identification:

1)getByRole
2)By text
3)css =@#id value\
4)Test Id
6)xpath

operations:
click()
dblclick()
click({button:'right'})
click({force:true}) - if button is overlapped



*/
import {test,expect} from '@playwright/test'

 test('Buttons and its actions' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.getByRole('button',{name:'Submit'}).first().click()
    await page.getByRole('button',{name:'Submit'}).first().getAttribute('class')
     
     
    })

     test('Multiple buttons,Print text of all the buttons' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

   let allButtons =  page.locator('button');
   let countofButtons = await allButtons.count();

   for(let i=0;i<countofButtons;i++){
    console.log(await allButtons.nth(i).textContent())
    }

    })