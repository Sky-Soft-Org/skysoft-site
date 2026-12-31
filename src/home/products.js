// The homepage's product data: the live showcase entries (screens, links, names) plus a short line for
// the systems section and the details for each product's window, in both languages.
// Order is the order of the tabs.
import { SHOWCASE } from '../data/showcase.js';

const BOTH_TIERS = {
  ar: 'يعمل وحده، ويترابط مع بقية أنظمة سكاي سوفت عند إضافتها.',
  en: 'It works on its own, and connects with the other Sky Soft systems when you add them.',
};

const MORE = {
  erp: {
    icon: 'monitor',
    ar: {
      line: 'الحسابات والفواتير والمخازن والتصنيع من شاشة واحدة.',
      runs: 'ويندوز', fits: 'المحاسب ومدير المخزن والإدارة',
      features: [
        ['الفواتير', 'فاتورة المبيعات وفاتورة المشتريات من المفضلة مباشرة.'],
        ['السندات', 'سند قبض من العميل، وسند دفع للمورد، وسند للمصروفات العامة.'],
        ['المخازن', 'التحويل من مخزن إلى مخزن، وقائمة الأصناف مع الأرصدة.'],
        ['الحسابات', 'قوائم الصناديق والعملاء والموردين والمصروفات مع الأرصدة.'],
        ['التصنيع والمطاعم', 'قائمة مستقلة لإدارة التصنيع وأخرى لإدارة المطاعم.'],
        ['المستخدمون', 'صلاحيات لكل مستخدم، وتبديل المستخدم من داخل البرنامج.'],
      ],
      link: 'تتزامن معه فواتير سمارت سيلز، وتصل إليه طلبات سكاي ماركت، وتُعرض أرقامه في سمارت ريبورتس.',
    },
    en: {
      line: 'Accounts, invoices, warehouses and manufacturing on one screen.',
      runs: 'Windows', fits: 'Accountants, warehouse managers and management',
      features: [
        ['Invoices', 'Sales and purchase invoices, straight from your favorites.'],
        ['Vouchers', 'Receipts from customers, payments to suppliers, and vouchers for general expenses.'],
        ['Warehouses', 'Transfers between warehouses, and the item list with balances.'],
        ['Accounts', 'Cash boxes, customers, suppliers and expenses, each listed with its balance.'],
        ['Manufacturing and restaurants', 'A separate menu to run manufacturing, and another to run restaurants.'],
        ['Users', 'Permissions for each user, and switching users from inside the program.'],
      ],
      link: 'Smart Sales invoices sync with it, Sky Market orders reach it, and Smart Reports shows its numbers.',
    },
  },
  reports: {
    icon: 'chart',
    ar: {
      line: 'المبيعات والأرباح والنقدية أمامك، من الكمبيوتر أو الموبايل.',
      runs: 'المتصفح، كمبيوتر وموبايل', fits: 'صاحب العمل والإدارة',
      features: [
        ['لوحة التحكم', 'المبيعات وصافي الربح والمصروفات والمركز النقدي لأي فترة تختارها.'],
        ['الصندوق والبنوك', 'قوائم الصناديق والبنوك مع الأرصدة، وكشف حساب لكل منها.'],
        ['الإيرادات والمصروفات', 'القوائم مع الأرصدة، وكشف حساب لكل إيراد ومصروف.'],
        ['الدائنون والمدينون', 'من له ومن عليه، مع كشف حساب لكل واحد.'],
        ['الأصناف', 'بحث وفلاتر، مع الكمية وسعر البيع وسعر الشراء لكل صنف.'],
        ['الأكثر مبيعاً', 'الأصناف الأكثر مبيعاً وأكثر العملاء شراءً.'],
      ],
      gallery: ['قائمة تقارير الحسابات', 'قائمة الأصناف بالفلاتر'],
      link: 'يقرأ أرقام اليوم فور تسجيلها. الأسماء والمبالغ في الصور مموّهة لحماية بيانات العميل.',
    },
    en: {
      line: 'Sales, profit and cash in front of you, on a computer or a phone.',
      runs: 'Browser, on computers and phones', fits: 'Business owners and management',
      features: [
        ['Dashboard', 'Sales, net profit, expenses and cash position for any period you choose.'],
        ['Cash and banks', 'Cash boxes and bank accounts with their balances, and a statement for each.'],
        ['Income and expenses', 'The lists with balances, and a statement for each income and expense item.'],
        ['Creditors and debtors', 'Who owes you and whom you owe, with a statement for each.'],
        ['Items', 'Search and filters, with the quantity, selling price and purchase price of each item.'],
        ['Best sellers', 'Your best-selling items and your top customers.'],
      ],
      gallery: ['The accounts reports list', 'The item list with filters'],
      link: "It reads today's numbers as soon as they are entered. Names and amounts in the screenshots are blurred to protect the client's data.",
    },
  },
  sales: {
    icon: 'device',
    ar: {
      line: 'المندوب يصدر الفاتورة من موبايله، وتتزامن مع نظامك.',
      runs: 'أندرويد وآيفون، بالعرض', fits: 'مندوبي المبيعات',
      features: [
        ['فاتورة المبيعات', 'العميل والأصناف والخصم والضريبة والمدفوع في شاشة واحدة.'],
        ['المردود', 'فاتورة مردود للمبيعات وأخرى للمشتريات.'],
        ['المشتريات', 'فاتورة المشتريات من المكان نفسه.'],
        ['البحث بالباركود', 'أضف الصنف بمسح الباركود، وشاهد الكمية المتاحة.'],
        ['كشف حساب', 'رصيد العميل السابق وحركته قبل إصدار الفاتورة.'],
        ['حركة الأصناف والمحلل اليومي', 'حركة كل صنف إجمالاً وتفصيلاً، وملخص اليوم.'],
      ],
      gallery: ['شاشة التقارير', 'فاتورة مبيعات'],
      link: 'كل فاتورة يصدرها المندوب تتزامن مع سكاي سوفت ERP.',
    },
    en: {
      line: 'Your sales rep issues the invoice from their phone, and it syncs with your system.',
      runs: 'Android and iPhone, held sideways', fits: 'Sales reps',
      features: [
        ['Sales invoice', 'Customer, items, discount, tax and amount paid on one screen.'],
        ['Returns', 'A return invoice for sales and another for purchases.'],
        ['Purchases', 'Purchase invoices from the same place.'],
        ['Barcode search', 'Add an item by scanning its barcode, and see how many are in stock.'],
        ['Account statement', "The customer's previous balance and activity before you issue the invoice."],
        ['Item movement and daily summary', "Each item's movement in total and in detail, and a summary of the day."],
      ],
      gallery: ['The reports screen', 'A sales invoice'],
      link: 'Every invoice your rep issues syncs with Sky Soft ERP.',
    },
  },
  market: {
    icon: 'cart',
    ar: {
      line: 'متجر بقالة أونلاين، وطلباته تصل مباشرة إلى حساباتك.',
      runs: 'المتصفح، موبايل وكمبيوتر', fits: 'السوبرماركت ومحلات البقالة',
      features: [
        ['التصنيفات والبحث', 'كل الأقسام في شريط واحد، وبحث باسم المنتج.'],
        ['العروض', 'بانر رئيسي وشريط للشحن المجاني وخصومات على المنتجات.'],
        ['السلة والمفضلة', 'إضافة للسلة بضغطة، وحفظ المنتجات المفضلة.'],
        ['طلباتي', 'العميل يتابع طلباته من حسابه.'],
        ['وصل حديثاً والأكثر مبيعاً', 'رفوف جاهزة تعرض الجديد والأكثر طلباً.'],
        ['ربط عبر API', 'نهيّئ واجهة API لتتكامل مع أنظمتك الحالية.'],
      ],
      link: 'تصل طلبات سكاي ماركت مباشرة إلى حساباتك.',
    },
    en: {
      line: 'An online grocery store whose orders go straight into your accounts.',
      runs: 'Browser, on phones and computers', fits: 'Supermarkets and grocery stores',
      features: [
        ['Categories and search', 'Every department in one bar, and search by product name.'],
        ['Offers', 'A main banner, a free-shipping strip and product discounts.'],
        ['Cart and favorites', 'Add to the cart in one tap, and save favorite products.'],
        ['My orders', 'Customers follow their orders from their account.'],
        ['New arrivals and best sellers', "Ready-made shelves for what's new and what sells most."],
        ['API integration', 'We set up an API so it works with the systems you already have.'],
      ],
      link: 'Sky Market orders go straight into your accounts.',
    },
  },
  catalog: {
    icon: 'catalog',
    ar: {
      line: 'منتجاتك بصورها وأسعارها على الإنترنت، والطلب يصلك على واتساب.',
      runs: 'المتصفح، موبايل وكمبيوتر', fits: 'المحلات والشركات التي تستقبل طلباتها على واتساب',
      features: [
        ['الأقسام والبحث', 'كل الأقسام في شريط واحد، وبحث باسم المنتج.'],
        ['السعر والترتيب', 'فلتر بالسعر، وترتيب بالاسم أو من الأقل سعراً إلى الأعلى.'],
        ['شبكة أو قائمة', 'العميل يختار طريقة العرض وعدد المنتجات في الصفحة.'],
        ['وحدات البيع', 'المنتج الواحد يُباع بالقطعة أو بالعلبة، ولكل وحدة سعرها.'],
        ['الطلب على واتساب', 'العميل يملأ السلة ويكتب اسمه وعنوانه، فيصلك الطلب برسالة واتساب.'],
        ['لوحة التحكم', 'غيّر شعارك وصور منتجاتك، وأظهر المجموعات أو أخفها بنفسك.'],
      ],
      link: BOTH_TIERS.ar,
    },
    en: {
      line: 'Your products online with photos and prices, and orders that reach you on WhatsApp.',
      runs: 'Browser, on phones and computers', fits: 'Shops and companies that take orders on WhatsApp',
      features: [
        ['Categories and search', 'Every department in one bar, and search by product name.'],
        ['Price and sorting', 'Filter by price, and sort by name or by price.'],
        ['Grid or list', 'Customers choose the layout and how many products each page shows.'],
        ['Selling units', 'Sell the same product by the piece or by the box, each with its own price.'],
        ['Orders on WhatsApp', 'Customers fill the cart, add their name and address, and the order reaches you as a WhatsApp message.'],
        ['Control panel', 'Change your logo and product photos, and show or hide product groups yourself.'],
      ],
      link: BOTH_TIERS.en,
    },
  },
  wear: {
    icon: 'shirt',
    ar: {
      line: 'متجر ملابس بالماركات والمقاسات، على الموبايل والكمبيوتر.',
      runs: 'المتصفح، موبايل وكمبيوتر', fits: 'محلات الملابس والأحذية',
      features: [
        ['أقسام للجميع', 'رجال وسيدات وأطفال من القائمة الرئيسية.'],
        ['الماركات', 'شريط للماركات يوصل الزائر لما يفضّله.'],
        ['المقاسات', 'كل منتج يعرض مقاساته المتاحة.'],
        ['التسوق حسب الفئة', 'الزائر يبدأ من الرياضة التي يمارسها.'],
        ['السلة والمفضلة', 'عدد المنتجات والإجمالي ظاهران دائماً.'],
        ['العروض', 'صفحة مستقلة للعروض.'],
      ],
      link: BOTH_TIERS.ar,
    },
    en: {
      line: 'A clothing store with brands and sizes, on phones and computers.',
      runs: 'Browser, on phones and computers', fits: 'Clothing and shoe stores',
      features: [
        ['Sections for everyone', 'Men, women and kids, from the main menu.'],
        ['Brands', 'A strip of brands that takes visitors to the ones they like.'],
        ['Sizes', 'Every product shows the sizes in stock.'],
        ['Shop by sport', 'Visitors start from the sport they play.'],
        ['Cart and favorites', 'The number of items and the total are always in view.'],
        ['Offers', 'A page of its own for offers.'],
      ],
      link: BOTH_TIERS.en,
    },
  },
  restaurant: {
    icon: 'utensils',
    ar: {
      line: 'منيو بالصور، وطلبات الصالة والتيك أواي والتوصيل من شاشة واحدة.',
      runs: 'المتصفح، كمبيوتر وموبايل', fits: 'المطاعم',
      features: [
        ['المنيو بالصور', 'كل صنف بصورته وسعره، والإضافة بضغطة واحدة.'],
        ['الفئات والبحث', 'تنقّل بين الفئات، وبحث سريع في القائمة.'],
        ['الصالة', 'الصالات والطاولات على بُعد لمسة.'],
        ['التيك أواي', 'طلب خارجي من الشاشة نفسها.'],
        ['التوصيل', 'طلبات التوصيل مع السائقين.'],
        ['وضع داكن ولغتان', 'المظهر واللغة يتغيران من أعلى الشاشة.'],
      ],
      link: BOTH_TIERS.ar,
    },
    en: {
      line: 'A menu with photos, and dine-in, takeaway and delivery orders on one screen.',
      runs: 'Browser, on computers and phones', fits: 'Restaurants',
      features: [
        ['Menu with photos', 'Every dish with its photo and price, added in one tap.'],
        ['Categories and search', 'Move between categories, and search the menu quickly.'],
        ['Dining hall', 'Halls and tables one tap away.'],
        ['Takeaway', 'Takeaway orders from the same screen.'],
        ['Delivery', 'Delivery orders, each with its driver.'],
        ['Dark mode and two languages', 'Theme and language switch from the top of the screen.'],
      ],
      link: BOTH_TIERS.en,
    },
  },
};

const byLang = {};
// The products in one language: { ...showcase entry, icon, line, runs, fits, features, gallery, link }
export function productsIn(lang) {
  byLang[lang] ??= Object.entries(MORE).map(([id, more]) => ({
    ...SHOWCASE.find((s) => s.id === id), icon: more.icon, ...more[lang],
  }));
  return byLang[lang];
}
