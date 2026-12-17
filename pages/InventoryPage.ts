import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly backpackTitle: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backpackTitle = page.getByTestId('item-4-title-link');
        this.addToCartButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
        this.removeButton = page.getByTestId('remove-sauce-labs-backpack');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
    }

    async addBackpackToCart() {
        await this.addToCartButton.click();
    }
}