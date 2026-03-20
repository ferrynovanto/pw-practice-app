import { test, expect } from '@playwright/test'
import { NavigatePage } from '../page-objects/navigatePage'
import { FormLayoutsPage } from '../page-objects/formLayoutsPage'

test.beforeEach('Access the page', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('Navigate to the form page', async ({ page }) => {
    const navigateTo = new NavigatePage(page);
    await navigateTo.formLayoutPages();
    await navigateTo.datePickerPage();
})

test.describe('Using POM to Sign In', () => {
    test('Sign In Grid using Page Object', async ({ page }) => {
        const navigateTo = new NavigatePage(page)
        const onFormLayoutsPage = new FormLayoutsPage(page)

        await navigateTo.formLayoutPages();
        await onFormLayoutsPage.submitUsingGrdiFormWithCredentialAndSelectOption('mail@mail.com', 'password', 'Option 1')

    })
})