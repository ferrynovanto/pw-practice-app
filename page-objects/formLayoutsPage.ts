import { Locator, Page } from '@playwright/test'

export class FormLayoutsPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page;
    }

    async submitUsingGrdiFormWithCredentialAndSelectOption(email: string, password: string, optionText: string) {
        const usingTheGridForm = this.page.locator('nb-card', { hasText: "Using the Grid" })
        const emailField = usingTheGridForm.getByRole('textbox', { name: "Email" })
        const passwordField = usingTheGridForm.getByRole('textbox', { name: "Password" })
        const radioButton1 = usingTheGridForm.getByLabel(optionText)
        const signInBtn = usingTheGridForm.getByText('Sign in')

        await emailField.fill(email);
        await passwordField.fill(password);
        await radioButton1.check({ force: true });
        await signInBtn.click()
    }
}