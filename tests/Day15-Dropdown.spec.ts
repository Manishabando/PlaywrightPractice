/*

Dropdown
1)identify a dropdown
2)select an option
  selectOptopn = value , label, index

Normal html dropdown- <select> dropdown
Custom dropdown - ,div.  ul li span mat-select

*/

import {test,expect} from '@playwright/test'

 test('Handling dropdown' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#country').selectOption({value:'japan'})
    await page.locator('#country').selectOption({label:'Japan'})
    await page.locator('#country').selectOption({index:2})
 })

 
 test('Retrive all the dropdown options' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    let countrylist= await page.locator('#country option').allTextContents()
    console.log(countrylist)

})

