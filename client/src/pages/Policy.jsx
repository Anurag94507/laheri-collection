import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { useSettings } from '../context/SettingsContext.jsx';
import { telHref, whatsappHref } from '../components/SendCodeLinks.jsx';
import { IconArrowRight, IconWhatsApp } from '../components/Icons.jsx';

const POLICIES = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    description: 'How Laheri Collection uses the details you share when you shop with us.',
    path: '/privacy',
    sections: [
      {
        heading: 'What we collect',
        body: 'We store the details you give us to process an order: your name, phone number, email address, delivery address and order history. If you create an account, we keep your bag and past orders linked to that account.',
      },
      {
        heading: 'How we use it',
        body: 'We use your details to confirm orders, send updates on WhatsApp or email, arrange delivery and handle alterations, returns or refunds. If you subscribe to the offers list, we use your email or WhatsApp number only to send offers and new arrivals.',
      },
      {
        heading: 'Payments',
        body: 'Online payments are handled by our payment partner. We do not store your full card or UPI credentials on our servers.',
      },
      {
        heading: 'Sharing',
        body: 'We share your address and phone number with the delivery partner only for the purpose of delivering your order. We never sell your personal data.',
      },
      {
        heading: 'Your choices',
        body: 'You can ask us to correct or delete your account details at any time. Message the shop on WhatsApp or call us, and we will remove your data unless we must keep an order record for accounting or legal reasons.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    description: 'The rules that apply when you shop online with Laheri Collection.',
    path: '/terms',
    sections: [
      {
        heading: 'Orders and prices',
        body: 'All prices are in Indian rupees and include applicable taxes. An order is confirmed only after we accept it and send a confirmation. If a piece is out of stock or a price was listed in error, we will contact you to cancel or adjust the order.',
      },
      {
        heading: 'Product photographs',
        body: 'We photograph our garments on the rail. Colour and texture can look slightly different on different screens. Fabric notes and descriptions are written by the shop team and are as accurate as we can make them.',
      },
      {
        heading: 'Alterations and sizing',
        body: 'Free alterations are available within three days for pieces bought from the shop, subject to the fabric and the fit requested. Size charts are a guide; message us if you are unsure before ordering.',
      },
      {
        heading: 'Games and offers',
        body: 'Spin the wheel and puzzle rewards are valid for one play per visit and can be redeemed in store or at checkout as stated. Offers cannot be combined unless we say so.',
      },
      {
        heading: 'Governing law',
        body: 'These terms are governed by the laws of India. Any dispute will be handled by the courts of Sultanpur, Uttar Pradesh.',
      },
    ],
  },
  returns: {
    eyebrow: 'Help',
    title: 'Return & Refund Policy',
    description: 'What to do if a piece does not fit or arrives with a problem.',
    path: '/returns',
    sections: [
      {
        heading: 'Exchange for size or fit',
        body: 'You can request a size exchange within 7 days of delivery. The piece must be unworn, unwashed and have its original tags and packaging. Altered or customised pieces cannot be returned or exchanged.',
      },
      {
        heading: 'Damaged or wrong item',
        body: 'If you receive a damaged piece or the wrong item, tell us within 48 hours of delivery with a photo. We will arrange a replacement or a full refund, including delivery charges.',
      },
      {
        heading: 'How to start a return',
        body: 'Message the shop on WhatsApp or call us with your order number. We will confirm whether the piece is eligible and arrange pickup or ask you to bring it to the shop.',
      },
      {
        heading: 'Refunds',
        body: 'Once the returned piece reaches us and passes inspection, we process the refund within 5 to 7 working days to the original payment method. Cash-on-delivery orders are refunded by bank transfer or UPI.',
      },
      {
        heading: 'Non-returnable items',
        body: 'Altered pieces, custom stitching, dhotis and other innerwear cannot be returned for hygiene or fitting reasons, unless they arrived damaged or incorrect.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Help',
    title: 'Shipping Policy',
    description: 'Delivery times, charges and tracking for orders from Laheri Collection.',
    path: '/shipping',
    sections: [
      {
        heading: 'Where we deliver',
        body: 'We deliver across Uttar Pradesh. If your pin code is outside our current delivery area, message us and we will check whether we can arrange a courier.',
      },
      {
        heading: 'Charges',
        body: 'Delivery is free on orders above ₹1,999. Below that amount, the delivery charge is shown at checkout before you pay.',
      },
      {
        heading: 'Dispatch and delivery time',
        body: 'Ready pieces are dispatched within 1 to 2 working days. Delivery usually takes 3 to 7 working days, depending on your city. Pieces that need alteration take 3 extra days for tailoring before dispatch.',
      },
      {
        heading: 'Tracking',
        body: 'You will receive an order ID when you check out. Use the Track order page to see the current status of your order.',
      },
      {
        heading: 'Store pickup',
        body: 'You can also choose to collect your order from the shop at Dariyapur Chauraha, Sultanpur. We will message you when the piece is ready.',
      },
    ],
  },
};

export default function Policy({ kind = 'privacy' }) {
  const policy = POLICIES[kind] || POLICIES.privacy;
  const { settings } = useSettings();
  const shop = settings?.shop;

  usePageMeta({
    title: `${policy.title} | Laheri Collection`,
    description: policy.description,
    path: policy.path,
  });

  return (
    <div>
      <PageHero eyebrow={policy.eyebrow} title={policy.title} description={policy.description} compact />
      <section className="container-x max-w-3xl py-10 sm:py-14">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">Last updated · January 2027</p>

        <div className="mt-8 space-y-8">
          {policy.sections.map((section) => (
            <article key={section.heading} className="border-t border-ink/15 pt-5">
              <h2 className="font-display text-[22px] leading-tight text-navy sm:text-[26px]">{section.heading}</h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink/65 sm:text-sm">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 border border-ink/15 bg-paper p-6">
          <p className="eyebrow-line">Questions about this policy?</p>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-ink/60">
            Contact the shop and we will explain anything in this policy or help with your order.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {shop?.whatsapp && (
              <a
                href={whatsappHref(shop.whatsapp, `Hello Laheri Collection! I have a question about your ${policy.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-navy btn-sm"
              >
                <IconWhatsApp size={14} /> WhatsApp us
              </a>
            )}
            {shop?.phone && (
              <a href={telHref(shop.phone)} className="btn-outline btn-sm">
                Call {shop.phone}
              </a>
            )}
            <Link to="/contact" className="btn-outline btn-sm">
              Contact page <IconArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
