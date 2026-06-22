class InventoryPage {

    constructor(page) {

        this.page = page;
        this.pageTitle = '.title';
    }

    async getPageTitle() {
        return await this.page.locator(this.pageTitle).textContent();
    }
}

module.exports = InventoryPage;