export interface Translations {
  heroHeadline1: string;
  heroHeadline2: string;
  heroSubtext: string;
  ctaPrimary: string;
  ctaSecondary: string;
  translatedBy?: string;
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  exchangeRate: number;
  pppFactor: number;
  language: string;
  translations: Translations;
}

export const countries: Country[] = [
  {
    code: "US",
    name: "USA",
    flag: "🇺🇸",
    currency: "USD",
    currencySymbol: "$",
    exchangeRate: 1,
    pppFactor: 1,
    language: "English",
    translations: {
      heroHeadline1: "Sell Global.",
      heroHeadline2: "Earn Local.",
      heroSubtext: "The first Link-in-Bio that speaks every language.",
      ctaPrimary: "Start Selling Free",
      ctaSecondary: "See How It Works",
    },
  },
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    currency: "INR",
    currencySymbol: "₹",
    exchangeRate: 84,
    pppFactor: 0.4,
    language: "Hindi",
    translations: {
      heroHeadline1: "ग्लोबल बेचें।",
      heroHeadline2: "लोकल कमाएं।",
      heroSubtext: "पहला लिंक-इन-बायो जो हर भाषा बोलता है।",
      ctaPrimary: "मुफ्त में बेचना शुरू करें",
      ctaSecondary: "देखें कैसे काम करता है",
      translatedBy: "Translated to Hindi by Prism",
    },
  },
  {
    code: "BR",
    name: "Brazil",
    flag: "🇧🇷",
    currency: "BRL",
    currencySymbol: "R$",
    exchangeRate: 5.5,
    pppFactor: 0.5,
    language: "Portuguese",
    translations: {
      heroHeadline1: "Venda Global.",
      heroHeadline2: "Ganhe Local.",
      heroSubtext: "O primeiro Link-in-Bio que fala todas as línguas.",
      ctaPrimary: "Comece a Vender Grátis",
      ctaSecondary: "Veja Como Funciona",
      translatedBy: "Translated to Portuguese by Prism",
    },
  },
  {
    code: "ES",
    name: "Spain",
    flag: "🇪🇸",
    currency: "EUR",
    currencySymbol: "€",
    exchangeRate: 0.92,
    pppFactor: 1,
    language: "Spanish",
    translations: {
      heroHeadline1: "Vende Global.",
      heroHeadline2: "Gana Local.",
      heroSubtext: "El primer Link-in-Bio que habla todos los idiomas.",
      ctaPrimary: "Empieza a Vender Gratis",
      ctaSecondary: "Mira Cómo Funciona",
      translatedBy: "Translated to Spanish by Prism",
    },
  },
];

export const calculateLocalPrice = (
  priceUSD: number,
  country: Country
): { original: string; local: string; hasPPP: boolean; rawLocal: number; rawOriginal: number } => {
  const localPrice = priceUSD * country.exchangeRate * country.pppFactor;
  const originalLocal = priceUSD * country.exchangeRate;
  
  return {
    original: `${country.currencySymbol}${originalLocal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    local: `${country.currencySymbol}${localPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    hasPPP: country.pppFactor < 1,
    rawLocal: localPrice,
    rawOriginal: originalLocal,
  };
};
