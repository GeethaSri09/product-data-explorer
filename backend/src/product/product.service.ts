import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.schema';
import { chromium } from 'playwright';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<Product>,
  ) {}

  async getByCategory(categorySlug: string, page = 1) {
    const cached = await this.productModel.find({ categorySlug });
    if (cached.length > 0) return cached;

    const url = `https://www.worldofbooks.com${categorySlug}?page=${page}`;

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const pageObj = await context.newPage();

    await pageObj.goto(url, { waitUntil: 'domcontentloaded' });

    try {
      await pageObj.click('button:has-text("Accept")', { timeout: 3000 });
    } catch {}

    for (let i = 0; i < 6; i++) {
      await pageObj.mouse.wheel(0, 3000);
      await pageObj.waitForTimeout(1000);
    }

    const products = await pageObj.$$eval(
      'a[href^="/products/"]',
      (links) =>
        links
          .map((a) => {
            const href = a.getAttribute('href');
            if (!href) return null;

            const parent = a.closest('div');
            const title =
              parent?.querySelector('h3')?.textContent?.trim() ||
              a.textContent?.trim() ||
              '';

            if (!title) return null;

            const imageUrl =
              parent?.querySelector('img')?.getAttribute('src') || '';

            return {
              title,
              author: '',
              price: '',
              imageUrl,
              sourceUrl: href,
              sourceId: href.split('/').pop() || href,
            };
          })
          .filter(Boolean),
    );

    for (const p of products as any[]) {
      await this.productModel.updateOne(
        { sourceId: p.sourceId },
        {
          ...p,
          categorySlug,
          lastScrapedAt: new Date(),
        },
        { upsert: true },
      );
    }

    await browser.close();
    return this.productModel.find({ categorySlug });
  }

  // ✅ MUST be inside class
  async getById(id: string) {
    return this.productModel.findOne({
      $or: [{ sourceId: id }, { sourceUrl: `/products/${id}` }],
    });
  }
}
