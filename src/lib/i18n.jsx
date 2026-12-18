import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Every string on the site, in English and Arabic, as the reference site has them.
export const STRINGS = {
  brand: { en: `Hassaan Perfumes`, ar: `حسان للعطور` },
  tagline: { en: `Crafted Luxury.`, ar: `فخامةٌ مصنوعة بإتقان.` },
  'nav.shop': { en: `Shop`, ar: `المتجر` },
  'nav.maison': { en: `The House`, ar: `الدار` },
  'nav.bag': { en: `Bag`, ar: `الحقيبة` },
  'nav.otherLang': { en: `العربية`, ar: `English` },
  'nav.otherLangLabel': { en: `Switch to Arabic`, ar: `التبديل إلى الإنجليزية` },
  'hero.label': {
    en: `Fragrance showroom — drag, or use the arrow keys, to travel between scents`,
    ar: `معرض العطور — اسحب أو استخدم مفاتيح الأسهم للتنقل بين العطور`,
  },
  'hero.discover': { en: `Discover the scent`, ar: `اكتشف العطر` },
  'hero.index': { en: `All scents`, ar: `جميع العطور` },
  'hero.prev': { en: `Previous scent`, ar: `العطر السابق` },
  'hero.next': { en: `Next scent`, ar: `العطر التالي` },
  'hero.of': { en: `of`, ar: `من` },
  edp: { en: `Perfume extra`, ar: `عطر مركّز` },
  'note.Top': { en: `Top`, ar: `المقدمة` },
  'note.Heart': { en: `Heart`, ar: `القلب` },
  'note.Base': { en: `Base`, ar: `القاعدة` },
  'cart.add': { en: `Add to bag`, ar: `أضف إلى الحقيبة` },
  'cart.added': { en: `Added to bag`, ar: `أُضيف إلى الحقيبة` },
  'cart.title': { en: `Your Bag`, ar: `حقيبتك` },
  'cart.close': { en: `Close`, ar: `إغلاق` },
  'panel.back': { en: `Back`, ar: `رجوع` },
  'cart.empty': { en: `Your bag is empty`, ar: `حقيبتك فارغة` },
  'cart.emptyHint': {
    en: `Choose a scent from the collection to begin.`,
    ar: `اختر عطرًا من المجموعة للبدء.`,
  },
  'cart.continue': { en: `Continue browsing`, ar: `متابعة التصفح` },
  'cart.remove': { en: `Remove`, ar: `إزالة` },
  'cart.subtotal': { en: `Subtotal`, ar: `المجموع الفرعي` },
  'cart.shipping': {
    en: `Shipping and taxes calculated at checkout.`,
    ar: `تُحتسب الضرائب ورسوم الشحن عند الدفع.`,
  },
  'cart.checkout': { en: `Proceed to checkout`, ar: `إتمام الشراء` },
  'cart.view': { en: `View bag`, ar: `عرض الحقيبة` },
  'cart.checkoutNow': { en: `Checkout now`, ar: `اشترِ الآن` },
  'cart.decrease': { en: `Decrease quantity`, ar: `تقليل الكمية` },
  'cart.increase': { en: `Increase quantity`, ar: `زيادة الكمية` },
  'collection.notes': { en: `The notes`, ar: `المكوّنات` },
  'house.eyebrow': { en: `The House`, ar: `الدار` },
  'shop.eyebrow': { en: `The Collection`, ar: `المجموعة` },
  'shop.title': { en: `Perfume extra`, ar: `عطور الدار` },
  'shop.intro': {
    en: `Six compositions in two collections — gold and black — each built around rare materials.`,
    ar: `ستة عطور في مجموعتين، الذهبية والسوداء، كلٌّ منها مبنيٌّ على خامات نادرة.`,
  },
  'materials.title': { en: `{n} rare materials`, ar: `{n} خامة نادرة` },
  'family.all': { en: `All`, ar: `الكل` },
  'family.women': { en: `For her`, ar: `للنساء` },
  'family.men': { en: `For him`, ar: `للرجال` },
  'family.unisex': { en: `Unisex`, ar: `للجنسين` },
  'line.gold': { en: `Gold collection`, ar: `المجموعة الذهبية` },
  'line.black': { en: `Black collection`, ar: `المجموعة السوداء` },
  'shop.view': { en: `View`, ar: `عرض` },
  'story.p1': {
    en: `Hassaan begins with a name drawn as a single flame of calligraphy — pressed in gold on every bottle, box and seal we make.`,
    ar: `تبدأ حسان باسمٍ مرسومٍ كشعلةٍ واحدة من الخط العربي — مختومٍ بالذهب على كل زجاجةٍ وعلبةٍ وختمٍ نصنعه.`,
  },
  'story.p2': {
    en: `Our perfumes are composed the way a home is perfumed for guests: oud warming in the mabkhara, smoke rising through the room, gold catching the light.`,
    ar: `نؤلّف عطورنا كما يُعطَّر البيت لاستقبال الضيوف: عودٌ يتّقد في المبخرة، ودخانٌ يعلو في المكان، وذهبٌ يلتقط الضوء.`,
  },
  'coll.gold': { en: `The Gold Collection`, ar: `المجموعة الذهبية` },
  'coll.silver': { en: `The Silver Collection`, ar: `المجموعة الفضية` },
  'coll.goldSub': { en: `Gold caps · warm, golden scents`, ar: `أغطية ذهبية · عطور دافئة` },
  'coll.silverSub': { en: `Silver caps · bold scents for him`, ar: `أغطية فضية · عطور جريئة له` },
  'coll.open': { en: `View the collection`, ar: `تصفّح المجموعة` },
  'coll.discover': { en: `Discover`, ar: `اكتشف` },
  'coll.buySet': { en: `Buy the full set`, ar: `اشترِ المجموعة كاملة` },
  'gift.card': { en: `Build a gift`, ar: `كوّن هديتك` },
  'gift.cardSub': { en: `Choose a mix of scents`, ar: `اختر مزيجًا من العطور` },
  'gift.title': { en: `Build your gift`, ar: `كوّن هديتك` },
  'gift.intro': {
    en: `Choose two or more scents to give together.`,
    ar: `اختر عطرين أو أكثر لتُهديها معًا.`,
  },
  'gift.selected': { en: `selected`, ar: `مختارة` },
  'gift.min': { en: `Choose at least two scents`, ar: `اختر عطرين على الأقل` },
  'gift.note': { en: `Gift message (optional)`, ar: `رسالة الهدية (اختياري)` },
  'gift.notePh': { en: `Write a few words for them…`, ar: `اكتب كلمات قليلة لمن تُهديه…` },
  'gift.checkout': { en: `Checkout the gift`, ar: `اشترِ الهدية` },
  'gift.total': { en: `Total`, ar: `الإجمالي` },
  preview: { en: `Online store coming soon`, ar: `المتجر الإلكتروني قريبًا` },
  soon: { en: `Coming soon`, ar: `قريبًا` },
  soldOut: { en: `Sold out`, ar: `نفدت الكمية` },
  location: { en: `Egypt`, ar: `مصر` },
  'footer.rights': { en: `All rights reserved.`, ar: `جميع الحقوق محفوظة.` },
}

const LANG_KEY = `hassaan.lang`

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === `en` || saved === `ar`) return saved
  } catch {}
  return typeof navigator !== `undefined` && navigator.language?.startsWith(`ar`) ? `ar` : `en`
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const dir = lang === `ar` ? `rtl` : `ltr`

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {}
  }, [])

  const value = useMemo(() => {
    const money = new Intl.NumberFormat(lang === `ar` ? `ar-EG` : `en-EG`, {
      style: `currency`,
      currency: `EGP`,
      maximumFractionDigits: 0,
    })
    return {
      lang,
      dir,
      setLang,
      t: (key) => STRINGS[key][lang],
      l: (pair) => pair[lang],
      // First-strong isolate so the price reads right inside Arabic text.
      formatPrice: (amount) => `\u2068` + money.format(amount) + `\u2069`,
    }
  }, [lang, dir, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw Error(`useI18n must be used inside <I18nProvider>`)
  return ctx
}
