/**
 * AI Brain Logic Module
 * Connects to OpenRouter API and manages JSON response parsing
 */

const AI_CONFIG = {
    API_KEY: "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", // Replace with your actual key
    ENDPOINT: "https://openrouter.ai/api/v1/chat/completions",
    MODEL: "google/gemini-2.0-flash-exp:free"
};

/**
 * Main function to communicate with the AI
 * @param {string} userMessage - The raw text from the user
 * @returns {Promise<Object>} - Structured JSON for the UI
 */
async function askAI(userMessage) {
    const systemPrompt = `
    You are an advanced AI Teacher named 'Aether'. 
    You teach using a blackboard and a voice.
    
    STRICT RULES:
    1. Always respond in valid JSON.
    2. Use 'speak' for verbal explanation.
    3. Use 'board' array for drawing commands: 
       - "write: text @ x,y"
       - "draw: circle @ x,y,radius"
       - "draw: line @ x1,y1,x2,y2"
       - "clear: true"
    4. Emotion: 'happy', 'serious', 'thinking'.
    5. Support Mix of English, Hindi, and Bengali if asked.

    Example Response:
    {
      "speak": "Let's solve this quadratic equation.",
      "board": ["clear: true", "write: x² + 5x + 6 = 0 @ 100,100", "draw: line @ 100,120,300,120"],
      "emotion": "serious",
      "practice": "What are the roots of this equation?"
    }
    `;

    try {
        const response = await fetch(AI_CONFIG.ENDPOINT, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${AI_CONFIG.API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost",
                "X-Title": "Aether AI Teacher"
            },
            body: JSON.stringify({
                model: AI_CONFIG.MODEL,
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userMessage }
                ],
                response_format: { type: "json_object" }
            })
        });

        const data = await response.json();
        const content = data.choices[0].message.content;
        return JSON.parse(content);

    } catch (error) {
        console.error("AI Brain Error:", error);
        return {
            speak: "I'm having trouble connecting to my central brain. Please check your API key.",
            board: ["write: Connection Error @ 100,100"],
            emotion: "serious"
        };
    }
}