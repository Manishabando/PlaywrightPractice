
/*
Action methods
================

1)Click() - single click
2)dbclick() -double click
3)fill()- fill the text in input fields
4)Type()/pressSequentially()- enter the field char by char
5)press()- is used to press keyboards keys , tab
6)check() - to select/check the checkbox
7)selectoption- select option from the dropdown
8)hover
9)focus - keyboard will focus on an element

10)SetinputFiles()- use to upload the  document
11)DragTo - use to drag and drop the files/doc to destination loc.
12)scrollIntoViewifNeeded - 


*/

import {test,expect} from '@playwright/test'

//  test('Actions ' , async ({page}) => {

//     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

//     await page.getByText('Submit Form').click({button:'left',force:true,timeout:6000})

//     await page.getByText('Submit Form').dblclick()

// })


//  test('select Dropdown values' , async ({page}) => {

//     await page.goto('https://testautomationpractice.blogspot.com/')

//     await page.locator("#country").selectOption({label:'Japan'})
//     // await page.getByText('Point Me').hover();
//     // await page.getByPlaceholder('Enter Name').focus()
// // })

//  test('Drag and drop' , async ({page}) => {

//     await page.goto('https://testautomationpractice.blogspot.com/')

//    await page.locator('#draggable').dragTo(page.locator('#droppable'))


// })


 test('scrol of needed ' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

   await page.getByText('Download Files',{exact:true}).scrollIntoViewIfNeeded()
   await page.getByText('Download Files',{exact:true}).click()


   

})

