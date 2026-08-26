const { chromium } = require('playwright');
const path = require('path');

const baseUrl = process.env.CAPTURE_BASE_URL || 'http://127.0.0.1:3000';
const outDir = path.join(process.cwd(), 'Portfolio-Screenshots');
const desktop = { width: 1920, height: 1080 };
const tablet = { width: 820, height: 1180 };
const mobile = { width: 390, height: 844 };

async function waitForReady(page) {
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(700);
  await page.evaluate(async () => {
    const images = Array.from(document.images);
    await Promise.all(images.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
        setTimeout(resolve, 2500);
      });
    }));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(250);
}

async function setRoute(page, route) {
  await page.evaluate((nextRoute) => {
    function findFiber(node) {
      if (!node) return null;
      const key = Object.keys(node).find((item) => item.startsWith('__reactFiber$'));
      return key ? node[key] : null;
    }
    function walk(fiber) {
      if (!fiber) return null;
      if (
        fiber.memoizedState &&
        fiber.memoizedState.memoizedState &&
        typeof fiber.memoizedState.memoizedState === 'object' &&
        Object.prototype.hasOwnProperty.call(fiber.memoizedState.memoizedState, 'page') &&
        fiber.memoizedState.queue
      ) {
        return fiber;
      }
      return walk(fiber.child) || walk(fiber.sibling);
    }
    const rootFiber = findFiber(document.body) || findFiber(document.querySelector('main'));
    const pageFiber = walk(rootFiber);
    if (!pageFiber || !pageFiber.memoizedState || !pageFiber.memoizedState.queue) {
      throw new Error('Unable to locate route state');
    }
    pageFiber.memoizedState.queue.dispatch(nextRoute);
  }, route);
  await waitForReady(page);
}

async function shot(page, filename) {
  await waitForReady(page);
  await page.screenshot({
    path: path.join(outDir, filename),
    fullPage: false,
    animations: 'disabled',
    caret: 'hide',
  });
}

async function main() {
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--hide-scrollbars', '--disable-dev-shm-usage'],
  }).catch(() => chromium.launch({
    headless: true,
    args: ['--hide-scrollbars', '--disable-dev-shm-usage'],
  }));

  const context = await browser.newContext({
    viewport: desktop,
    deviceScaleFactor: 1,
    colorScheme: 'light',
  });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.log(`[browser-error] ${msg.text()}`);
  });

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await waitForReady(page);
  await shot(page, '01-homepage-desktop.png');

  await setRoute(page, { page: 'shop' });
  await shot(page, '02-shop-products-grid-desktop.png');
  await shot(page, '03-shop-filters-sidebar-desktop.png');

  await page.locator('.top-search input').fill('cashmere');
  await page.keyboard.press('Enter');
  await setRoute(page, { page: 'search' });
  await shot(page, '04-product-search-results-desktop.png');
  await page.locator('.top-search input').fill('');
  await page.keyboard.press('Enter');
  await waitForReady(page);

  await setRoute(page, { page: 'category', category: 'Outerwear' });
  await shot(page, '05-category-detail-outerwear-desktop.png');
  await setRoute(page, { page: 'collections' });
  await shot(page, '06-collections-desktop.png');
  await setRoute(page, { page: 'categories' });
  await shot(page, '07-categories-desktop.png');

  await setRoute(page, { page: 'product', productId: 1 });
  await shot(page, '08-product-details-gallery-desktop.png');
  await page.locator('.thumbs button').nth(1).click();
  await page.locator('.main-image').click();
  await shot(page, '09-product-details-zoom-state-desktop.png');
  await page.locator('.primary-btn').filter({ hasText: 'Add to cart' }).first().click();
  await shot(page, '10-cart-drawer-open-desktop.png');
  await page.locator('.cart-drawer header button').first().click();
  await waitForReady(page);

  await setRoute(page, { page: 'cart' });
  await shot(page, '11-cart-page-order-summary-desktop.png');
  await setRoute(page, { page: 'checkout' });
  await shot(page, '12-checkout-step-1-shipping-desktop.png');
  await page.locator('.steps button').nth(1).click();
  await shot(page, '13-checkout-step-2-delivery-desktop.png');
  await page.locator('.steps button').nth(2).click();
  await shot(page, '14-checkout-step-3-payment-desktop.png');
  await page.locator('.steps button').nth(3).click();
  await shot(page, '15-checkout-step-4-review-desktop.png');
  await setRoute(page, { page: 'confirmation', orderId: 'MM-2056' });
  await shot(page, '16-order-confirmation-desktop.png');
  await setRoute(page, { page: 'track' });
  await shot(page, '17-track-order-desktop.png');
  await setRoute(page, { page: 'wishlist' });
  await shot(page, '18-wishlist-desktop.png');

  await setRoute(page, { page: 'login' });
  await shot(page, '19-login-desktop.png');
  await setRoute(page, { page: 'register' });
  await shot(page, '20-register-desktop.png');
  await setRoute(page, { page: 'forgot' });
  await shot(page, '21-forgot-password-desktop.png');
  await setRoute(page, { page: 'reset' });
  await shot(page, '22-reset-password-desktop.png');

  await setRoute(page, { page: 'account' });
  await shot(page, '23-my-account-dashboard-desktop.png');
  await setRoute(page, { page: 'profile' });
  await shot(page, '24-profile-desktop.png');
  await setRoute(page, { page: 'orders' });
  await shot(page, '25-order-history-desktop.png');
  await setRoute(page, { page: 'orderDetail', orderId: 'MM-2048' });
  await shot(page, '26-order-details-desktop.png');
  await setRoute(page, { page: 'addresses' });
  await shot(page, '27-saved-addresses-desktop.png');
  await setRoute(page, { page: 'payments' });
  await shot(page, '28-saved-payment-methods-desktop.png');
  await setRoute(page, { page: 'notifications' });
  await shot(page, '29-notifications-desktop.png');

  await setRoute(page, { page: 'contact' });
  await shot(page, '30-contact-desktop.png');
  await setRoute(page, { page: 'about' });
  await shot(page, '31-about-desktop.png');
  await setRoute(page, { page: 'faq' });
  await shot(page, '32-faq-desktop.png');
  await setRoute(page, { page: 'shipping' });
  await shot(page, '33-shipping-returns-desktop.png');
  await setRoute(page, { page: 'privacy' });
  await shot(page, '34-privacy-policy-desktop.png');
  await setRoute(page, { page: 'terms' });
  await shot(page, '35-terms-desktop.png');
  await setRoute(page, { page: 'notFound' });
  await shot(page, '36-404-desktop.png');

  await page.setViewportSize(tablet);
  await setRoute(page, { page: 'home' });
  await shot(page, '37-tablet-home.png');
  await setRoute(page, { page: 'shop' });
  await shot(page, '38-tablet-shop.png');
  await setRoute(page, { page: 'product', productId: 5 });
  await shot(page, '39-tablet-product-details.png');
  await setRoute(page, { page: 'checkout' });
  await shot(page, '40-tablet-checkout.png');

  await page.setViewportSize(mobile);
  await setRoute(page, { page: 'home' });
  await shot(page, '41-mobile-home.png');
  await page.locator('.mobile-icon').first().click();
  await shot(page, '42-mobile-menu-open.png');
  await page.locator('.mobile-panel header button').first().click();
  await waitForReady(page);
  await setRoute(page, { page: 'shop' });
  await shot(page, '43-mobile-shop.png');
  await page.locator('.filter-toggle').first().click();
  await shot(page, '44-mobile-filter-drawer.png');
  await setRoute(page, { page: 'product', productId: 3 });
  await shot(page, '45-mobile-product-details.png');
  await setRoute(page, { page: 'cart' });
  await shot(page, '46-mobile-cart.png');
  await setRoute(page, { page: 'checkout' });
  await shot(page, '47-mobile-checkout.png');
  await setRoute(page, { page: 'account' });
  await shot(page, '48-mobile-account.png');

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
