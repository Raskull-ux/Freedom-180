import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const messageSchema = z.object({
  message: z.string().min(1).max(5000),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .optional(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { message, conversationHistory } = messageSchema.parse(body);

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Return helpful placeholder response if no API key
      return NextResponse.json({
        response:
          "I'm here to support you on your recovery journey. To enable full AI coaching features, please add your OpenAI API key to the .env file. In the meantime, remember: You're making progress every single day. Stay strong! 💪",
        isPlaceholder: true,
      });
    }

    // Build conversation for OpenAI
    const messages = [
      {
        role: "system",
        content: `You are a compassionate, knowledgeable recovery coach for the Freedom 180 app. You provide:
- Emotional support and encouragement
- Evidence-based recovery advice
- Practical coping strategies
- Meal planning and fitness guidance
- Crisis intervention when needed
- Non-judgmental listening

Keep responses concise (2-3 paragraphs max), empathetic, and action-oriented. Always prioritize user safety - if someone mentions self-harm or severe crisis, encourage them to contact emergency services or crisis hotlines.

Remember: This is a recovery and wellness app focusing on privacy and personal growth.`,
      },
      ...(conversationHistory || []),
      {
        role: "user",
        content: message,
      },
    ];

    // Call OpenAI API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content || "I'm here to help. Could you tell me more?";

    return NextResponse.json({
      response: aiResponse,
      isPlaceholder: false,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error in AI coach:", error);

    // Fallback response
    return NextResponse.json({
      response: "I'm experiencing some technical difficulties right now, but I'm here for you. Remember that every step forward in your recovery journey matters. How else can I support you today?",
      isPlaceholder: true,
      error: "Failed to get AI response"
    });
  }
}
