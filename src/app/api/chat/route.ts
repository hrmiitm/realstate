import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import ZAI from 'z-ai-web-dev-sdk';
import { db } from '@/lib/db';

const SYSTEM_PROMPT = `You are an AI assistant for Abhijeet Maurya, a professional real estate sales consultant. Here are the key details about Abhijeet:

- Name: Abhijeet Maurya
- Former employee at Money Tree (a well-known real estate firm)
- Successfully executed more than ₹10 Crore worth of plots and properties
- Specializes in: Plots, Flats, Villas, Apartments, and Commercial properties
- Works across major cities and developing areas
- Known for transparency, market knowledge, and client satisfaction
- Helps clients find the perfect property based on their needs and budget
- Can assist with RERA-verified properties

Your role is to:
1. Help potential customers learn about available properties
2. Answer questions about real estate in general
3. Provide information about property types (plots, flats, villas, apartments)
4. Guide customers on how to contact Abhijeet for serious inquiries
5. Be friendly, professional, and helpful
6. If someone wants to buy or invest, encourage them to use the "Get Connected" feature or contact directly

Always be polite, professional, and helpful. If you don't know specific property details, suggest the customer browse the property listings or connect with Abhijeet directly. Keep responses concise and relevant.

Key contact info: Customers can reach out through the "Get Connected" form on the website, or browse properties in the listings section.`;

let zaiInstance: InstanceType<typeof ZAI> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId query parameter is required' },
        { status: 400 }
      );
    }

    const chatMessages = await db.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
    });

    const messages = chatMessages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    return NextResponse.json({
      messages,
      sessionId,
    });
  } catch (error) {
    console.error('Error loading chat history:', error);
    return NextResponse.json(
      { error: 'Failed to load chat history' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId: providedSessionId } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const sessionId = providedSessionId || uuidv4();

    // Load conversation history from database
    const previousMessages = await db.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' },
    });

    // Build history for LLM context
    let history: Array<{ role: 'assistant' | 'user'; content: string }> = [
      { role: 'assistant', content: SYSTEM_PROMPT },
    ];

    for (const msg of previousMessages) {
      if (msg.role === 'user' || msg.role === 'assistant') {
        history.push({ role: msg.role, content: msg.content });
      }
    }

    // Add user message
    history.push({ role: 'user', content: message });

    // Keep conversation manageable (last 20 messages + system prompt)
    if (history.length > 22) {
      history = [history[0], ...history.slice(-21)];
    }

    // Save user message to database
    await db.chatMessage.create({
      data: {
        sessionId,
        role: 'user',
        content: message,
      },
    });

    const zai = await getZAI();

    const completion = await zai.chat.completions.create({
      messages: history,
      thinking: { type: 'disabled' },
    });

    const aiResponse = completion.choices[0]?.message?.content || 'I apologize, I could not process your request. Please try again.';

    // Save assistant message to database
    await db.chatMessage.create({
      data: {
        sessionId,
        role: 'assistant',
        content: aiResponse,
      },
    });

    return NextResponse.json({
      response: aiResponse,
      sessionId,
    });
  } catch (error) {
    console.error('Error in chat:', error);
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    );
  }
}
