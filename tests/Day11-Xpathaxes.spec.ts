/*

xpath axes:
============

If we do not have any unique identifier to identify an element
Dom is dyanamic
Need to locate element based on other elements

syntax:
Currentnode/axesmethod::filtering(destination)
Currentnode/axesmethod::tagname[index]
Currentnode/axesmethod::directxpath

1)Child
 //section[@id="role-locator"]/child::div
 //section[@id="role-locator"]/child::p


2)Parent - it will locate the parent of the current node
//label[text()="email address:"]/parent::*

3)Ancestor- it will return parent+next level of hieracry
   //label[text()="email address:"]/ancestor::*
      //label[text()="email address:"]/ancestor::div[@class="post-outer"] - filtering

4)Descendent - it will return all the children+childer's child as well.
      //label[text()="email address:"]/descendant::*

5)Preceding - we use this when we do not have any relationship.
to locate element Above the webelement is preceding


6)Following - to locate element Above the webelement is preceding

//label[text()="email address:"]/following::a[contains{@href}]

*/