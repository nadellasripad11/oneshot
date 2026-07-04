import { Anthropic } from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const { goal, category } = await request.json();

    if (!goal) {
      return Response.json(
        { error: 'Goal is required' },
        { status: 400 }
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

    const message = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 300,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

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
