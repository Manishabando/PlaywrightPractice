/*
2)getByText() =text of the web element

await page.getByText('Home')

3)getByLabel() = used for the forms element
want to identify a field by label.



4)getByPlaceholder() = it will use placeholder attribute
we can use this if element has placeholder attribute


5)getByAltText() - mainly used for images having alt atribute


6)getByTitle() - used for any element which is having title element

7)getBtTestId()

*/

import {test,expect} from '@playwright/test'

test('getByText' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.getByText('Submit Form').isVisible();
        
    
    })

test('getByLabel' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.getByLabel('Email Address:').fill('manishabando@gmail.com');
        
    
    })

    test('getByPlaceholder' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.getByPlaceholder('Enter your full name').fill('Manisha Bando');
        
    
    })

    test('getByAltText' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.getByAltText('logo image').isVisible();
        
    
    })

    test('getByTitle' , async ({page}) => {

     await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

     await page.getByTitle('Home page link').isVisible();
        
    
    })


    