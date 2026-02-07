# 💎 Prism: The Self-Localizing Global Store

<img width="800" height="377" alt="image" src="https://github.com/user-attachments/assets/f28acc19-a88d-43cc-b19a-4046a59eb45d" />

> A "Link-in-Bio" store that automatically adapts its **Language** and **Price** based on where the visitor is coming from. No manual JSON files. No hardcoded currencies.

## 🔗 Quick Links
- **🚀 Live Demo:** [https://prisma-nine-ashen.vercel.app/]
- **📺 Video Walkthrough:** [https://youtu.be/miMBFnL2sWI]
- **📝 Read the Story:** [Dev.to Article: How I Built This](https://dev.to/coderotakux/i-built-a-global-store-that-automatically-adjusts-price-and-language-no-json-files-required-f7h)

---

## 🖼️ Screenshots

<img width="800" height="425" alt="image" src="https://github.com/user-attachments/assets/e8585a08-c270-4019-833e-eda3d6a2480d" />
<img width="800" height="380" alt="image" src="https://github.com/user-attachments/assets/4c1a7b6b-7547-458a-b246-b6d0fd121d6a" />

---

## 🧐 The Problem
Building a global product is hard. Usually, you have to:
1.  Manually create `en.json`, `es.json`, `fr.json` files.
2.  Hardcode currency conversions.
3.  Hope that $50 is affordable in India (it's not).

## 💡 The Solution: Prism
Prism removes the friction of internationalization (i18n).
* **🌍 Auto-Location Detection:** Identifies the user's country instantly.
* **💸 PPP Pricing (Purchasing Power Parity):** Automatically adjusts the price to be affordable for that specific region’s economy.
* **🗣️ AI Localization:** Uses **Lingo.dev** to translate the interface on the fly. No more managing massive translation files manually.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Database & Auth:** [Supabase](https://supabase.com/)
- **Localization & AI:** [Lingo.dev](https://lingo.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

Follow these steps to run Prism locally.

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/prism-store.git
cd prism-store
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add the following keys:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Lingo.dev Configuration
LINGO_API_KEY=your_lingo_api_key

# App Config
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Run the Development Server
```bash
npm run dev
```

Open http://localhost:3000 with your browser to see the result.

---

## 🧩 How It Works

**Middleware Interception**  
When a request comes in, Next.js Middleware detects the user's geo location (provided by Vercel).

**Context Injection**  
The app determines the correct locale and currency factor based on the country code.

**Lingo.dev Generation**  
Instead of looking up a static string in a JSON file, the text is passed through the Lingo SDK to ensure context-aware translation.

**Dynamic Rendering**  
The page renders server-side with the correct language and adjusted price visible immediately.

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for more **Auto-Magic** features:

1. Fork the Project  
2. Create your Feature Branch  
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. Commit your Changes  
   ```bash
   git commit -m "Add some AmazingFeature"
   ```
4. Push to the Branch  
   ```bash
   git push origin feature/AmazingFeature
   ```
5. Open a Pull Request

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgments
- Huge thanks to the **Lingo.dev** team for the hackathon opportunity and the amazing SDK  
- **Supabase** for making the backend seamless
