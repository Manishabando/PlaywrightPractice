/*

X- path 
==========================================
its an xml path to identify in a webpage:

1)Absolute x path
/html/body/div[3]/div[2]/div[1]
single slash

2)Relative x path
dubole slash
//tag[@attribute="attribute value"]
//input[@id="username"]

Different syntaxes for relaive x path:
1)//tag[@attribute="attribute value"]
//input[@id="username"]

2)Multiple attributs:
//input[@id="username"][@id="email"]

3)Or -  //tag[@a='val1' or @id='val2']
  
4) And -//tag[@a='val1' and @id='val2']

5) text attribute
//tagname[text()='textelement']
//label[text()="Email address:"]

6) contains - check if tat text contains

//button[contains(text(),'123')]
//button[contains(text(),'login')]
//a[contains(text(),'Automation testing')]

7)strats-with
//a[starts-with(@id,'username')]

8) indexing
//a[starts-with(@id,'username')][1] - first element

//a[starts-with(@id,'username')][2]

//a[starts-with(@id,'username')][last] - last element

9)position
//a[starts-with(@id,'username')][position()=5]
//a[starts-with(@id,'username')][position()>5]
//a[starts-with(@id,'username')][position()mod 2 =0]



10)normalize-space
space - this covers the space.

//a[contains(@id='123')]
//a[normalize-space(@id)='123]


/- immediate child
//- descendents
. -current node
.. -move to immediate parent

//div[@class="dhss"]/div
//div[@class="dhss"]/div//div
//div[@class="dhss"]/.
//div[@class="dhss"]/..





*/
import {test,expect} from '@playwright/test'

 test('Xpath ' , async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    
})