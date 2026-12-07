import { type Page} from '@playwright/test';

export class HomePage { 
    constructor(private page: Page) { 
        this.page = page;

    }

    async open() { 
        await this.page.goto('/');
    }

    async addFirstCartToCart() { 
         await this.page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
         await this.page.getByTestId('catModalAddToCardButton').click();
    }
}