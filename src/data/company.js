// Sky Soft's contact details, used by the header, contact section and footer.
// Requests and questions come in by WhatsApp or phone, on two different numbers.
export const COMPANY = {
  phone: '010 6218 5244', // the call number, shown in the footer
  phoneHref: 'tel:+201062185244',
  whatsapp: '201022246012', // the WhatsApp number: international format, digits only (for wa.me links)
  whatsappShown: '010 2224 6012', // the same number as it is written on the page
  email: '', // TODO: add the company email; email links stay hidden while this is empty
};

// Opens a WhatsApp chat with Sky Soft, optionally with the first message already typed
export const whatsappUrl = (text) =>
  `https://wa.me/${COMPANY.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
