<img width="1839" height="725" alt="image" src="https://github.com/user-attachments/assets/87178c7b-603f-4e4f-a4fc-3b1e13685f31" />
# 💎 Prism: The Self-Localizing Global Store

<img width="800" height="377" alt="image" src="https://github.com/user-attachments/assets/439f001f-2ae2-4d8c-8402-344286c0da08" />



> A "Link-in-Bio" store that automatically adapts its **Language** and **Price** based on where the visitor is coming from. No manual JSON files. No hardcoded currencies.

## 🔗 Quick Links
- **🚀 Live Demo:** [https://prisma-nine-ashen.vercel.app/]
- **📺 Video Walkthrough:** [(https://youtu.be/miMBFnL2sWI)]
- **📝 Read the Story:** [Dev.to Article: How I Built This](https://dev.to/coderotakux/i-built-a-global-store-that-automatically-adjusts-price-and-language-no-json-files-required-f7h)

---

## 🖼️ Screenshots

| Landing Page (US View) | Landing Page (India View) |
|:---:|:---:|
| ![US Screenshot](<img width="1839" height="725" alt="image" src="https://github.com/user-attachments/assets/d9a0410e-e9a6-485c-95a6-d16b9b9e2ced" />
) | ![India Screenshot](<img width="800" height="380" alt="image" src="https://github.com/user-attachments/assets/968b310b-ba97-4c5a-b917-8110ec71a4cd" />
) |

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
git clone [https://github.com/your-username/prism-store.git](https://github.com/your-username/prism-store.git)
cd prism-store
2. Install Dependencies
Bash
npm install
# or
yarn install
# or
pnpm install
3. Environment Variables
Create a .env.local file in the root directory and add the following keys:

Code snippet
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Lingo.dev Configuration
LINGO_API_KEY=your_lingo_api_key

# App Config
NEXT_PUBLIC_BASE_URL=http://localhost:3000
4. Run the Development Server
Bash
npm run dev
Open http://localhost:3000 with your browser to see the result.

🧩 How It Works
Middleware Interception: When a request comes in, Next.js Middleware detects the user's geo location (provided by Vercel).

Context Injection: The app determines the correct locale and currency factor based on the country code.

Lingo.dev Generation: Instead of looking up a static string in a JSON file, the text is passed through the Lingo SDK to ensure context-aware translation.

Dynamic Rendering: The page renders server-side with the correct language and adjusted price visible immediately.

🤝 Contributing
Contributions are welcome! If you have ideas for more "Auto-Magic" features:

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📜 License
Distributed under the MIT License. See LICENSE for more information.

🙏 Acknowledgments
Huge thanks to the Lingo.dev team for the hackathon opportunity and the amazing SDK!

Supabase for making the backend seamless.
