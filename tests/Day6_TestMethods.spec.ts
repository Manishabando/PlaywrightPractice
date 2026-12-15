import {test,expect} from '@playwright/test'
/*
Methods in Test

1.test.only() - run only selected test
2.test.skip() - to skip a test
3.test.fixme() - make a test needing a fix and skip the execution
4.test.fail() - run a test expecting it ti fail
5.test.slow()- it wil  trip-le the timeout //30 sec
6.test.setTimeout(35000)
7.grip command - npx playwright test --grip @smoke

//test.describe
to group multiple tets cases inti single suite



*/

test.describe('login module cases' , () => {


test('first test @smoke' , async({page})=>{
await page.goto('https://www.amazon.in/')
})

//actions
//assertions


test('Second test @smoke' , async({page})=>{
await page.goto('https://www.amazon.in/')
test.setTimeout(35000)
})

test.skip('Third test @regression' , async({page})=>{
await page.goto('https://www.amazon.in/')

})

test('Fourth test @regression ' , async({page})=>{
await page.goto('https://www.amazon.in/')
//expect(20).toBe(30)
})

})