import { test, expect } from '@playwright/test';

// test('Verify Storylink annotation-1',{
//     annotation: {
//         type: 'StoryID',
//         description: ' Storylink annotation'
//     }

// } , async ({ page }) => {
//     console.log("This is a test to verify the Storylink annotation");
//     await page.goto('https://google.com');
//     await expect(page).toHaveTitle("Google");
//     // Add your test steps here
// });

test('Provide Multiple annotations',
     {
        tag: ['@Positive', '@Sanity'],
    annotation: [{
        type: 'Google Title Verification',
        description: 'We are going to verify the title of google page'
    }, {
        type: 'StoryID-01',
        description: ' Storylink annotation-01'
    }]
    
}, async ({ page }) => {
    console.log("This is a test to verify the Storylink annotation");
    await page.goto('https://google.com');
    await expect(page).toHaveTitle("Google");
    // Add your test steps here
});

test.describe('Verify Storylink annotation-1',{
    annotation: {
        type: 'StoryID',
        description: ' Storylink annotation'
    }

} , async () => {

    test('Test-1', async ({ page }) => {
    console.log("This is a test to verify the Storylink annotation");
    await page.goto('https://google.com');
    await expect(page).toHaveTitle("Google");
    // Add your test steps here 
});

test('Test-2', async ({ page }) => {
    console.log("This is a test to verify the Storylink annotation");
    await page.goto('https://google.com');
    await expect(page).toHaveTitle("Google");
    // Add your test steps here 
});

test('Test-3', async ({ page }) => {
    console.log("This is a test to verify the Storylink annotation");
    await page.goto('https://google.com');
    await expect(page).toHaveTitle("Google");
    // Add your test steps here 
});
});