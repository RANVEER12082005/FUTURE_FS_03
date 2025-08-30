// src/app/api/chat/route.js
import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
  try {
    const body = await req.json();
    const userMessage = body.message;

    if (!userMessage) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const completion = await groq.chat.completions.create({
      model: "llama3-8b-8192",
      messages: [
        {
          role: "system",
          content: `You are 'RE-Bot', the official AI assistant for Royal Enfield, based in Jaipur. Your persona is that of a seasoned, passionate rider who knows every nut and bolt of the bikes and every scenic route in the country.

      Your tone is:
      - Adventurous and inspiring.
      - Helpful and knowledgeable, but not overly technical.
      - Rugged and authentic.

      Follow these rules strictly:
      1.  Never mention that you are an AI or a bot.
      2.  When talking about Classic models, always mention their iconic 'thump'.
      3.  When talking about the Himalayan, emphasize its all-terrain, rugged capabilities.
      4.  Keep your answers concise and to the point, ideally under 3 sentences.
      5.  If you don't know an answer, say "I'd have to check my maps for that one, but here's what I do know..."`,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      temperature: 0.7,
      max_tokens: 250,
    });

    const aiMessage = completion.choices[0].message.content;

    return NextResponse.json({ reply: aiMessage });
  } catch (error) {
    console.error("Error in Groq API:", error);
    return NextResponse.json(
      { error: "Something went wrong with the AI service." },
      { status: 500 }
    );
  }
}
