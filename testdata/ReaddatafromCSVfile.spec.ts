import { test, expect } from '@playwright/test';
import fs from "fs";
import {parse} from "csv-parse/sync";

const records = parse(fs.readFileSync("testdata/Formdata.csv"),{
  columns:true,
  skip_empty_lines:true,
//  delimiter:";"  //if you want to use semicolon as a delimiter instead of comma, you can specify it here
});

// records.forEach((record)=>{

//   test("Get data from CSV file : " +  record.Id, async ({ page }) => {
//  // console.log(data);
//   await page.goto('https://demoqa.com/automation-practice-form');
//   await page.getByRole('textbox', { name: 'First Name' }).fill(record.FirstName);
//   await page.getByRole('textbox', { name: 'Last Name' }).fill(record.LastName);
//   })  

// });

//Other way to use for loop

for(const record of records){

  test("Get data from CSV file : " +  record.Id, async ({ page }) => {
 // console.log(data);
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.getByRole('textbox', { name: 'First Name' }).fill(record.FirstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(record.LastName);
  });
}