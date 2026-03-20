import { test, expect } from '@playwright/test'
import { FormLayoutsPage } from '../page-objects/formLayoutsPage'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

test.describe('Form Layout Page', () => {
    test.beforeEach(async ({ page }) => {

    })

    test('Input Fields', async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })
        const emailField = usingTheGridForm.getByRole('textbox', { name: "Email" })
        const passwordField = usingTheGridForm.getByRole('textbox', { name: "Password" })

        await emailField.fill('test@mail.com');
        await passwordField.fill('password123');

        const emailInputValue = await emailField.inputValue();
        expect(emailInputValue).toEqual('test@mail.com')
    })

    test('Radio Button', async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })
        const radioButton1 = usingTheGridForm.getByLabel('Option 1')
        await radioButton1.check({ force: true });

        const radioButton2 = usingTheGridForm.getByRole('radio', { name: 'Option 2' })
        await radioButton2.check({ force: true })

        //Validate Radio 2 is checked
        const radioStatus2 = await radioButton2.isChecked()
        expect(radioStatus2).toBeTruthy()

        //Validate Radio 1 is not checked
        const radioStatus1 = await radioButton1.isChecked()
        expect(radioStatus1).toBeFalsy()
    })
})

test.describe('Toastr Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Toastr').click()
    })

    test('Checkboxes', async ({ page }) => {
        const checkbox1 = page.getByRole('checkbox', { name: 'Hide on click' })
        await checkbox1.click({ force: true })

        //Loop through all checkboxes and click
        const allCheckboxes = page.getByRole('checkbox')
        for (const box of await allCheckboxes.all()) {
            await box.check({ force: true })
            expect(await box.isChecked()).toBeTruthy()
        }
    })
})

test.describe('Home Page', () => {
    test('List and Dropdown', async ({ page }) => {
        const themeDropdown = page.locator('ngx-header nb-select button')
        await themeDropdown.click()

        const listOfThemes = page.locator('nb-option-list nb-option')
        expect(listOfThemes).toHaveText(["Light", "Dark", "Cosmic", "Corporate"])

        //Verify the color
        await listOfThemes.filter({ hasText: "Cosmic" }).click()
        const pageHeader = page.locator('nb-layout-header')
        expect(pageHeader).toHaveCSS('background-color', 'rgb(50, 50, 89)')

        //Select and Verify the color
        const colors = {
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)"
        }

        await themeDropdown.click()
        for (const color in colors) {
            await listOfThemes.filter({ hasText: color }).click();
            expect(pageHeader).toHaveCSS('background-color', colors[color])

            if (color != "Corporate") {
                await themeDropdown.click()
            }
        }
    })
})

test.describe('Tooltips', () => {
    test.beforeEach('Access Tooltip Page', async ({ page }) => {
        await page.getByText('Modal & Overlays').click()
        await page.getByText('Tooltip').click()
    })

    test('Check Tooltip', async ({ page }) => {
        await page.getByRole('button', { name: 'Top' }).hover()
        const tooltipTop = await page.locator('nb-tooltip').textContent()
        expect(tooltipTop).toEqual('This is a tooltip')
    })
})

test.describe('Dialog Boxes', () => {
    test('Dialog Box from Browser', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        page.on('dialog', dialog => {
            expect(dialog.message()).toEqual("Are you sure you want to delete?")
            dialog.accept();
        })

        const firstEmail = page.getByRole('table').locator('tr', { hasText: 'mdo@gmail.com' })
        await firstEmail.locator('.nb-trash').click()
        expect(firstEmail).not.toBeVisible();
    })
})

test.describe('Tables', () => {
    test('Edit a row of data', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        const row = page.getByRole('table').locator('tr', { hasText: 'twitter@outlook.com' })
        const editBtn = row.locator('.nb-edit')
        await editBtn.click()

        const age = page.locator('input-editor').getByPlaceholder('Age')
        await age.clear()
        await age.fill('10')

        const checkMark = page.locator('.nb-checkmark')
        await checkMark.click();

        expect(await row.locator('td .ng-star-inserted').last().textContent()).toEqual('10')


        await page.locator('.ng2-smart-pagination-nav').getByText('2').click()
        const targetted = page.getByRole('table').locator('tr', { hasText: '11' })
            .filter({ has: page.locator('td').nth(1).getByText('11') })
        await targetted.locator('.nb-edit').click()
    })

    test('Assert multiple rows', async ({ page }) => {
        await page.getByText('Tables & Data').click()
        await page.getByText('Smart Table').click()

        const ages = ["20", "11"];
        for (let age of ages) {
            await page.locator('input-filter').getByPlaceholder('Age').clear()
            await page.locator('input-filter').getByPlaceholder('Age').fill(age)
            await page.waitForTimeout(500)

            const ageRows = page.locator('tbody tr')

            for (let ageRow of await ageRows.all()) {
                expect(await ageRow.locator('td .ng-star-inserted').last().textContent()).toEqual(age);
            }
        }
    })
})

test.describe('Datepicker', () => {
    test.beforeEach('Opening the page', async ({ page }) => {
        await page.getByText("Forms").click()
        await page.getByText("Datepicker").click()
    })

    test('Datepicking', async ({ page }) => {
        const inputCalendar = page.getByPlaceholder('Form Picker')
        await inputCalendar.click()

        await page.locator('[class="day-cell ng-star-inserted"]').getByText('1', { exact: true }).click()
        await expect(inputCalendar).toHaveValue('Dec 1, 2025')
    })

    test('Advance Datepicking', async ({ page }) => {
        const inputCalendar = page.getByPlaceholder('Form Picker')
        await inputCalendar.click()

        let date = new Date()
        date.setDate(date.getDate() + 330)
        const expectedDay = date.getDate().toString()
        const expectedMonthShort = date.toLocaleString('En-US', { month: 'short' })
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
        const expectedYear = date.getFullYear()
        const dateToAssert = `${expectedMonthShort} ${expectedDay}, ${expectedYear}`

        let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear} `

        while (!calendarMonthAndYear.includes(expectedMonthAndYear)) {
            await page.locator('[data-name="chevron-right"]').click()
            calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
        }

        await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDay, { exact: true }).click()
        await expect(inputCalendar).toHaveValue(dateToAssert)
    })
})

test.describe('Slider', () => {
    test('Slider test', async ({ page }) => {
        const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
        await tempGauge.evaluate(node => {
            node.setAttribute('cx', '268.137'),
                node.setAttribute('cy', '112.763')
        })
        await tempGauge.click()

        //Mouse Movement
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempBox.scrollIntoViewIfNeeded()
        const box = await tempBox.boundingBox()
        const x = box.x + box.width / 2
        const y = box.y + box.height / 2

        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x + 100, y)
        await page.mouse.move(x + 100, y + 100)
        await page.mouse.up()

        await expect(tempBox).toContainText('30')
    })
})