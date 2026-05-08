import { test } from "@playwright/test";

test('Upload file', async ({ page }) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');
//    await page.locator("#filesToUpload").setInputFiles("testdata\\File1.txt");

    //inorder to upload multiple file, we should have multiple attribute in the input tag, then we can use setInputFiles method to upload multiple files by passing an array of file paths
    await page.locator("#filesToUpload").setInputFiles(["testdata\\File1.txt","testdata\\File2.csv"]);
    //to remove all the files.
    await page.locator("#filesToUpload").setInputFiles([]);
})

test('Upload files where Input element is not file', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');

    const filechooserpromise = page.waitForEvent("filechooser");    
    await page.locator('#drag-drop-upload').click();
    const filechooser = await filechooserpromise;
    await filechooser.setFiles("testdata\\File1.txt");
})
