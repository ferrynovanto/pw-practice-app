import { expect, test } from '@playwright/test'

test.beforeEach('Access the page', async ({page}) => {
    await page.goto('http://uitestingplayground.com/ajax')
    await page.locator('#ajaxButton').click()
})

test('Click the Delayed Ajax Button', async ({page}) => {
    const textToVerify = await page.locator('.bg-success').textContent();
    expect(textToVerify).toEqual('Data loaded with AJAX get request.');

    const textToVerify2 = page.locator('.bg-success')
    await expect(textToVerify2).toHaveText('Data loaded with AJAX get request.', {timeout: 20000})
})

test('Alternative Wait', async ({page}) => {
    const textToVerify = page.locator('.bg-success')
    
    //WaitForSelector
    await page.waitForSelector('.bg-success')

    //Wait for Response
    //await page.waitForResponse('http://uitestingplayground.com/ajaxdata')

    await expect(textToVerify).toHaveText('Data loaded with AJAX get request.', {timeout: 20000})
})