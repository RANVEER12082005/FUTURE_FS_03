This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## ChatBot Setup

This project uses a third-party chatbot from [Groq.ai](https://groq.com/).

### Steps you need to take to setup the Chatbot:

#### &#8226; Go to the Groq Console: https://console.groq.com/

1. Sign up for an account.
2. In the dashboard, navigate to the "API Keys" section.
3. Click "+ Create API Key", give it a name, and create it.
4. Important: Copy the key immediately and save it somewhere safe.

#### &#8226; Secure the API Key

1. Create an .env.local file.
2. Add your new Groq API key like this:

```
GROQ_API_KEY="your_groq_api_key_here"
```

#### &#8226; Now let's get started.

## Getting Started

### Steps you need to take before running this project:

#### 1. Install dependencies:

```
npm install
```

#### Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
