# Safalta Academy — PWA

Live Class + Purani Classes + Notes/Books + Weekly Exam + AI Doubt Solver — sab ek app mein.

## Apne computer par chalane ke liye

1. [Node.js](https://nodejs.org) install karo (LTS version).
2. Terminal me is folder ke andar jaake:
   ```
   npm install
   npm run dev
   ```
3. Jo localhost link khulega, wahan app dikhega.

## GitHub + Vercel se deploy karna (bina local npm ke)

1. GitHub par naya repo banao.
2. Ye poora folder (unzip karke) ek saath drag-drop karo repo ke "Upload files" page par — individual files nahi, poora folder.
3. vercel.com par GitHub se sign in karo, is repo ko import karo, "Deploy" dabao.
4. Vercel khud `npm install` aur `npm run build` apne servers par chala dega.

## Features — kya kaam kar raha hai abhi

- **Live tab** — YouTube video embed. `src/data/mockData.js` me placeholder video ID hai, asli ID daal do.
- **Videos tab** — purani recorded classes ki list (mock data se).
- **Notes tab** — PDF notes ki list, download button.
- **Exam tab** — poora quiz-taking flow (timer, sawaal-jawaab, score) `src/data/examData.js` ke questions se. Abhi client-side hi hai, koi backend save nahi karta.
- **Doubt tab (AI Agent)** — student sawaal type kare, `/api/chat` (Vercel serverless function) Claude API ko safely call karke jawaab deta hai.

## Zaroori Setup — AI Doubt Solver ke liye

1. https://console.anthropic.com par API key banao.
2. Vercel dashboard > apna project > Settings > Environment Variables me jaake:
   - Name: `ANTHROPIC_API_KEY`
   - Value: apni key paste karo
   - **VITE_ prefix mat lagana** — ye sirf server (api/chat.js) ke liye hai, browser me kabhi nahi jaani chahiye.
3. Redeploy karo (Vercel dashboard me "Redeploy" button).
4. Note: Har sawaal par thoda sa cost lagta hai (Anthropic API usage-based hai) — ye ek chalta rehne wala kharcha hai, one-time nahi.

## Firebase connect karna (Videos/Notes/Exam ko dynamic banane ke liye)

Abhi sab kuch `src/data/*.js` files me hardcoded hai. Jab academy khud content upload karna chahegi (Admin Panel — Phase 3), tab Firebase chahiye hoga:

1. https://console.firebase.google.com par naya project banao.
2. Web app add karo, config values milengi.
3. `.env.example` ko copy karke `.env` banao, values bhar do.
4. Firestore Database aur Cloud Messaging console se enable karo.

## PWA icons (zaroori — abhi placeholder nahi hai)

`vite.config.js` manifest icons `public/icons/icon-192.png` aur `public/icons/icon-512.png` maangta hai — abhi ye files nahi hain. Asli logo se ye do PNG size bana ke `public/icons/` me daal dena, nahi to "Add to Home Screen" ka icon blank dikhega.

## Aage ka roadmap

- **Admin Panel** — academy khud notes/exam questions/live link upload kar sake (abhi sab code me hardcoded hai)
- **Real push notifications** — abhi sirf header me exam countdown dikhta hai. Asli push notification (jab app band ho tab bhi) ke liye Firebase Cloud Messaging + ek scheduled Cloud Function chahiye hogi jo har Saturday trigger ho
- **Exam results save karna** — abhi score sirf screen par dikhta hai, kahin save nahi hota. Firestore se student-wise result history banayi ja sakti hai
