import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category } from './category.schema';
import { PlaywrightCrawler } from 'crawlee';

@Injectable()
export class CategoryService {
  constructor(
    @InjectModel(Category.name)
    private readonly categoryModel: Model<Category>,
  ) {}

  async getByNavigationSlug(navigationSlug: string) {
    // 1) Cache check (return if already scraped)
    const cached = await this.categoryModel.find({
      slug: new RegExp(`^/${navigationSlug}`),
    });
    if (cached.length > 0) return cached;

    const categoryModel = this.categoryModel;
    const url = `https://www.worldofbooks.com/${navigationSlug}`;

    const crawler = new PlaywrightCrawler({
      async requestHandler({ page }) {
        await page.goto(url, { waitUntil: 'domcontentloaded' });

        // Grab all collection links (best-effort)
        const items = await page.$$eval(
          'a[href^="/collections/"]',
          (links) =>
            links
              .map((l) => ({
                title: l.textContent?.trim(),
                slug: l.getAttribute('href'),
              }))
              .filter((x) => x.title && x.slug),
        );

        // Insert as top-level categories (parentId = null)
        for (const it of items) {
          await categoryModel.updateOne(
            { slug: it.slug },
            {
              title: it.title,
              slug: it.slug,
              parentId: null,
              lastScrapedAt: new Date(),
            },
            { upsert: true },
          );
        }
      },
    });

    await crawler.run([url]);

    // Return saved categories
    return this.categoryModel.find({
      slug: new RegExp(`^/${navigationSlug}`),
    });
  }
}
