export interface LocalPrice {
    originalPrice: number;
    price: number;
    currency: string; // 'USD', 'INR', 'EUR', 'JPY'
    currencySymbol: string;
    discountApplied: boolean;
    discountPercentage: number;
}

export function calculateLocalPrice(basePriceUSD: number, locale: string): LocalPrice {
    // Default (USD)
    let result: LocalPrice = {
        originalPrice: basePriceUSD,
        price: basePriceUSD,
        currency: 'USD',
        currencySymbol: '$',
        discountApplied: false,
        discountPercentage: 0
    };

    switch (locale) {
        case 'hi': // India (PPP applied)
            // Strategy: 60% discount (0.4 multiplier) then convert to INR
            // Exchange rate approx 1 USD = 83 INR
            // Real PPP might be different but using user's simple heuristic
            const inrRate = 83;
            const pppFactor = 0.4; // 60% off
            result = {
                originalPrice: basePriceUSD,
                price: Math.floor(basePriceUSD * pppFactor * inrRate),
                currency: 'INR',
                currencySymbol: '₹',
                discountApplied: true,
                discountPercentage: 60
            };
            break;

        case 'es': // Spain/Europe (No discount, just conversion)
            // Rate approx 1 USD = 0.92 EUR
            const eurRate = 0.92;
            result = {
                originalPrice: basePriceUSD,
                price: parseFloat((basePriceUSD * eurRate).toFixed(2)),
                currency: 'EUR',
                currencySymbol: '€',
                discountApplied: false,
                discountPercentage: 0
            };
            break;

        case 'ja': // Japan (No discount, just conversion)
            // Rate approx 1 USD = 150 JPY
            const jpyRate = 150;
            result = {
                originalPrice: basePriceUSD,
                price: Math.floor(basePriceUSD * jpyRate),
                currency: 'JPY',
                currencySymbol: '¥',
                discountApplied: false,
                discountPercentage: 0
            };
            break;

        default:
            // USD (already set)
            break;
    }

    return result;
}
