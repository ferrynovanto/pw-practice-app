import { Locator, Page } from '@playwright/test'

export class NavigatePage {

    readonly page: Page
    readonly formLayoutMenuItem: Locator
    readonly datepickerMenuItem: Locator

    constructor(page: Page) {
        this.page = page;
        this.formLayoutMenuItem = page.getByText('Form Layouts')
        this.datepickerMenuItem = page.getByText('Datepicker')
    }

    async formLayoutPages() {
        await this.page.getByText('Forms').click()
        await this.formLayoutMenuItem.click()
    }

    async datePickerPage() {
        await this.page.getByText('Forms').click()
        await this.datepickerMenuItem.click()
    }

    private async selectGroupMenuItem(groupItemTitle: string) {
        const groupItemName = this.page.getByText(groupItemTitle)
        const isMenuOpened = await groupItemName.getAttribute('aria-expanded')
        if(isMenuOpened == "false") {
            await groupItemName.click()
        }
    }
}