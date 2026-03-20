import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test('Locator Syntax Rules', async ({ page }) => {
    //By Tag Name
    page.locator('input')

    //By Id
    page.locator('#inputEmail1')

    //By class value
    page.locator('.shape-rectangle')

    //By attribute
    page.locator('[placeholder="Email"]')

    //By Class Value (full)
    page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    //Combine
    page.locator('input[placeholder="Email"]')

    //XPath
    page.locator('//*[@id="inputEmail1"]')

    //Partial Text Match
    page.locator(':text("Using")')

    //Exact Text Match
    page.locator(':text-is("Using the Grid")')
})

test('User Facing Locators', async ({ page }) => {
    await page.getByRole('textbox', { name: "Email" }).first().click();
    await page.getByRole('button', { name: "Sign in" }).first().click();
    await page.getByLabel('Email').first().click();
    await page.getByPlaceholder('Jane Doe').first().click();
    await page.getByText('Using the Grid').first().click();
    //await page.getByTestId('Using the Grid').first().click();
})

test('Locating Child Element', async ({ page }) => {
    await page.locator('nb-card nb-radio :text-is("Option 1")').click();
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click();
    await page.locator('nb-card').getByRole('button', { name: 'Sign in' }).first().click()
})

test('Locating Parents Element', async ({ page }) => {
    await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('textbox', { name: "Email" }).first().click();
    await page.locator('nb-card', { has: page.locator('#inputEmail1') }).getByRole('textbox', { name: "Email" }).first().click();

    //Filter is similar with above
    await page.locator('nb-card').filter({ hasText: 'Using the Grid' }).getByRole('textbox', { name: "Email" }).first().click()
})

test('Reusing Locators', async ({ page }) => {
    const basicForm = page.locator('nb-card', { hasText: "Basic form" });
    const emailField = basicForm.getByRole('textbox', { name: "Email" }).first();
    const passwordField = basicForm.getByRole('textbox', { name: "Password" }).first();

    await emailField.fill('email@mail.com')
    await passwordField.fill('password123')
    await basicForm.getByRole('button', { name: "Submit" }).first().click()

    await expect(emailField).toHaveValue('email@mail.com')
})

test('Extracting values', async ({ page }) => {
    const basicForm = page.locator('nb-card').filter({ hasText: "Basic form" });
    const buttonText = await basicForm.locator('button').textContent();
    expect(buttonText).toEqual('Submit')

    const allRadioButtonText = await page.locator('nb-radio').allTextContents();
    expect(allRadioButtonText).toContain('Option 1')

    //Get the value
    const emailField = basicForm.getByRole('textbox', { name: "Email" }).first();
    await emailField.fill('email@mail.com')
    const emailInputValue = await emailField.inputValue();
    expect(emailInputValue).toContain('email@mail.com')

    //Get by attribute
    const placeholderValue = await emailField.getAttribute('placeholder')
    expect(placeholderValue).toContain('Email')
})

test('Assertions', async ({ page }) => {
    //General Assertions
    const text = await page.locator('nb-card', { hasText: "Using the Grid" }).getByRole('button', { name: 'Sign in' }).textContent();
    expect(text).toEqual('Sign in')
})