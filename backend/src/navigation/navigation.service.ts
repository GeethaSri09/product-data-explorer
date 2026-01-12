import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Navigation } from './navigation.schema';
import { PlaywrightCrawler } from 'crawlee';

@Injectable()
export class NavigationService {
  constructor(
    @InjectModel(Navigation.name)
    private readonly navigationModel: Model<Navigation>,
  ) {}

  async getNavigation() {
    const existing = await this.navigationModel.find();
    if (existing.length > 0) {
      return existing;
    }

    // 🔑 IMPORTANT FIX: store model reference
    const navigationModel = this.navigationModel;

    const crawler = new PlaywrightCrawler({
      async requestHandler({ page }) {
        await page.goto('https://www.worldofbooks.com/', {
          waitUntil: 'domcontentloaded',
        });

        const navItems = await page.$$eval(
          'a[href^="/"]',
          (links) =>
            links
              .map((l) => ({
                title: l.textContent?.trim(),
                slug: l.getAttribute('href'),
              }))
              .filter(
                (x) =>
                  x.title &&
                  x.slug &&
                  x.title.length < 30 &&
                  !x.slug.includes('account'),
              ),
        );

        for (const item of navItems) {
          await navigationModel.updateOne(
            { title: item.title },
            { ...item, lastScrapedAt: new Date() },
            { upsert: true },
          );
        }
      },
    });

    await crawler.run(['https://www.worldofbooks.com/']);
    return this.navigationModel.find();
  }
}
