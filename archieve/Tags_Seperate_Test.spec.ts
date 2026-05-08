import { test, expect } from '@playwright/test';

test.describe('Group of tests',{tag:"@Sanity"}, () => {

  test('Test 1 @Positive,@Smoke', async ({ page }) => {
    console.log("This is test 1");
  });

  test('Test 2 @Negative', async ({ page }) => {
    console.log("This is test 2");
  });

  test('Test 3 @Positive', async ({ page }) => {
    console.log("This is test 3");
  }); 

});
//Other way to write the tags.
 test('Test 4',{tag:["@Positive", "@Smoke"]} , async ({ page }) => {
    console.log("This is test 4");
  }); 

   test('Test 5',{tag:"@Negative"} , async ({ page }) => {
    console.log("This is test 5");
  }); 

   test('Test 6',{tag:"@Positive"} , async ({ page }) => {
    console.log("This is test 6");
  }); 