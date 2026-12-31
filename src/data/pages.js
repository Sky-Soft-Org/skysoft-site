// Each product's own English page, at en/<slug>/ (scripts/prerender.mjs writes them at build time).
// The slugs are the pages' addresses, which search engines keep: don't rename them.
// `title` and `desc` are the page's <title> and description in search results.
export const PRODUCT_PAGES = {
  erp: {
    slug: 'sky-soft-erp',
    title: 'Sky Soft ERP | Accounting, invoicing and inventory software for Windows',
    desc: 'Sky Soft ERP runs accounts, sales and purchase invoices, vouchers, warehouses, manufacturing and user permissions from one Windows system, in Arabic and English. Made by Sky Soft in Egypt.',
  },
  reports: {
    slug: 'smart-reports',
    title: 'Smart Reports by Sky Soft | Business reports on the web and your phone',
    desc: 'Smart Reports shows your sales, net profit, expenses, cash, banks, debtors and items from Sky Soft ERP in any browser, on a computer or a phone. Made by Sky Soft in Egypt.',
  },
  sales: {
    slug: 'smart-sales',
    title: 'Smart Sales by Sky Soft | Mobile invoicing app for sales reps',
    desc: 'Smart Sales lets sales reps issue sales, return and purchase invoices from an Android or iPhone, scan barcodes and check account statements, synced with Sky Soft ERP. Made by Sky Soft in Egypt.',
  },
  market: {
    slug: 'sky-market',
    title: 'Sky Market by Sky Soft | Online grocery store linked to your accounts',
    desc: 'Sky Market is an online grocery store with categories, offers, a cart and order tracking, and its orders go straight into Sky Soft ERP. Made by Sky Soft in Egypt.',
  },
  catalog: {
    slug: 'sky-catalog',
    title: 'Sky Catalog by Sky Soft | Online product catalog with WhatsApp orders',
    desc: 'Sky Catalog shows your products online with photos, prices and categories. Customers fill a cart and send the order to you on WhatsApp. Made by Sky Soft in Egypt.',
  },
  wear: {
    slug: 'sky-wear',
    title: 'Sky Wear by Sky Soft | Online store for clothing and shoe shops',
    desc: 'Sky Wear is an online store for clothing and shoe shops, with brands, sizes, sections for men, women and kids, and offers, on phones and computers. Made by Sky Soft in Egypt.',
  },
  restaurant: {
    slug: 'sky-restaurant',
    title: 'Sky Restaurant by Sky Soft | Restaurant menu and ordering system',
    desc: 'Sky Restaurant puts a menu with photos, dine-in tables, takeaway and delivery orders on one screen, in Arabic and English. Made by Sky Soft in Egypt.',
  },
};
