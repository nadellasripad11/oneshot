export async function POST(request: Request) {
  try {
    const { goal, category } = await request.json();

    if (!goal) {
      return Response.json(
        { error: 'Goal is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      console.error('GROK_API_KEY not found in environment');
      return Response.json(
        { error: 'Grok API key not configured' },
        { status: 500 }
      );
    }

    const prompt = `You are a helpful assistant that asks clarifying questions to better understand a user's needs.

The user has submitted the following goal/task: "${goal}"
Task category: ${category || 'general'}

Generate exactly 3 concise, specific clarifying questions that would help you better understand what the user wants and deliver a higher quality result. Questions should be:
- Focused and actionable
- Open-ended but not too broad
- Likely to reveal important context or constraints
- Numbered as 1., 2., 3.

Return ONLY the questions, nothing else. One question per line.`;

    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'grok-2',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Grok API error details:', {
        status: response.status,
        statusText: response.statusText,
        error: errorText,
        apiKey: apiKey ? 'present' : 'missing',
      });
      return Response.json(
        { error: `Grok API failed: ${response.status} - ${errorText.substring(0, 100)}` },
        { status: response.status }
      );
    }

    let data;
    try {
      data = await response.json();
    } catch (parseErr) {
      console.error('Failed to parse Grok response:', parseErr);
      return Response.json(
        { error: 'Invalid response from Grok API' },
        { status: 500 }
      );
    }
    const responseText = data.choices?.[0]?.message?.content || '';

    const questions = responseText
      .split('\n')
      .filter((line: string) => line.trim())
      .map((line: string) => line.replace(/^\d+\.\s*/, '').trim())
      .filter((q: string) => q.length > 0);

    return Response.json({
      questions: questions.slice(0, 4),
    });
  } catch (error) {
    console.error('Clarify task error:', error);
    return Response.json(
      { error: 'Failed to generate clarifying questions' },
      { status: 500 }
    );
  }
}
