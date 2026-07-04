import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent';

export async function POST(request: NextRequest) {
  try {
    const { result, goal, refinementType } = await request.json();

    if (!result || !goal || !refinementType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    let refinementPrompt = '';
    switch (refinementType) {
      case 'shorter':
        refinementPrompt = 'Make this significantly shorter and more concise. Remove unnecessary details and keep only the essentials.';
        break;
      case 'longer':
        refinementPrompt = 'Expand this with more details, examples, and thorough explanations. Add depth without being redundant.';
        break;
      case 'formal':
        refinementPrompt = 'Rewrite this in a more formal and professional tone. Use appropriate business language.';
        break;
      case 'casual':
        refinementPrompt = 'Rewrite this in a more casual, conversational tone. Make it friendly and approachable.';
        break;
      case 'clarify':
        refinementPrompt = 'Make this clearer and easier to understand. Simplify complex concepts and improve readability.';
        break;
      default:
        refinementPrompt = 'Improve this result.';
    }

    const prompt = `Original request: "${goal}"

Current result:
${result}

Task: ${refinementPrompt}

Important: Keep the same format and structure. Only modify the content as requested.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Gemini API error:', error);
      return NextResponse.json(
        { error: 'Failed to refine result' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const refinedResult = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated';

    return NextResponse.json({
      success: true,
      result: refinedResult,
      refinementType,
    });
  } catch (error) {
    console.error('Refinement error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
