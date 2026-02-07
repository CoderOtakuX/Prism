export type Locale = 'en' | 'hi' | 'es' | 'ja';

export const dictionary = {
    en: {
        buy: "Buy Now",
        access: "Lifetime Access",
        includes: "What's included",
        source: "Source files included",
        secure: "Secure payment via Stripe",
        preview: "Digital Product Preview",
        active: "PPP Active: Price adjusted for your region",
        save: "You saved",
        receipt: "A receipt has been sent to your email.",
        download: "Download Asset",
        shopMore: "Shop More",
        dashboard: "Go to Dashboard"
    },
    hi: {
        buy: "अभी खरीदें",
        access: "लाइफटाइम एक्सेस",
        includes: "क्या शामिल है",
        source: "सोर्स फाइलें शामिल हैं",
        secure: "सुरक्षित भुगतान",
        preview: "डिजिटल उत्पाद पूर्वावलोकन",
        active: "PPP सक्रिय: आपके क्षेत्र के लिए कीमत समायोजित",
        save: "आपने बचाया",
        receipt: "रसीद आपके ईमेल पर भेज दी गई है।",
        download: "एसेट डाउनलोड करें",
        shopMore: "और खरीदारी करें",
        dashboard: "डैशबोर्ड पर जाएं"
    },
    es: {
        buy: "Comprar ahora",
        access: "Acceso de por vida",
        includes: "Qué incluye",
        source: "Archivos fuente incluidos",
        secure: "Pago seguro",
        preview: "Vista previa del producto digital",
        active: "PPP Activo: Precio ajustado para tu región",
        save: "Ahorraste",
        receipt: "Se ha enviado un recibo a tu correo electrónico.",
        download: "Descargar activo",
        shopMore: "Comprar más",
        dashboard: "Ir al panel"
    },
    ja: {
        buy: "今すぐ購入",
        access: "無期限アクセス",
        includes: "含まれるもの",
        source: "ソースファイル込み",
        secure: "安全な決済",
        preview: "デジタル製品プレビュー",
        active: "PPP有効: 地域に合わせて価格調整済み",
        save: "節約しました",
        receipt: "領収書がメールに送信されました。",
        download: "アセットをダウンロード",
        shopMore: "もっと買い物する",
        dashboard: "ダッシュボードへ"
    }
} as const;

export const getDictionary = async (locale: Locale) => dictionary[locale] ?? dictionary.en;
