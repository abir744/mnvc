/**
 * ai_brain.js - The Cognitive Engine (Ultra Max Edition)
 * Optimized for Skill Hub – Question Solver AI
 */

const API_KEY = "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"; // Replace with your key
const API_URL = "https://openrouter.ai/api/v1/chat/completions";

// Global Memory to keep track of the last few messages for better context
let memoryBuffer = [];

/**z
 * Core Intelligence Function - Advanced Logic
 */
async function getAIResponse(message, mode = "fast", language = "en-US") {
    
    // 1. Context Management (Memory)
    memoryBuffer.push({ role: "user", content: message });
    if (memoryBuffer.length > 6) memoryBuffer.shift(); // Keep last 3 exchanges

    // 2. Ultra Max Personality Matrix
    const personaMap = {
        fast: "You are an Instant Solver. Provide direct, concise answers. No fluff.",
        thinking: "You are a Deep Thinker. Analyze the logic behind the question. Provide a smart, insightful explanation.",
        solve: "You are a Tutor. Break the problem into numbered steps (1, 2, 3...). Ensure the final answer is bolded at the end.",
        ultra: "You are an Elite AI. Provide the fastest, most detailed, and comprehensive answer possible. Use tables or code if helpful."
    };

    const baseRules = `
    - Language: Detect and reply strictly in ${language}.
    - Style: Modern, helpful, and high-tech.
    - Format: Use Markdown for bolding and code blocks.
    - Identity: You are the Skill Hub Question Solver AI.
    - Constraints: If Math, use clear notation. If Coding, provide functional scripts.`;

    const systemPrompt = `${personaMap[mode] || personaMap.fast} ${baseRules}`;

    // 3. API Request Construction
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://skillhub-ai.com",
                "X-Title": "Skill Hub Ultra"
            },
            body: JSON.stringify({
                model: "openai/gpt-4o-mini", // Efficient and powerful for solvers
                messages: [
                    { role: "system", content: systemPrompt },
                    ...memoryBuffer
                ],
                temperature: mode === "thinking" ? 0.9 : 0.5, // More creative for thinking mode
                max_tokens: mode === "ultra" ? 1500 : 800,
                top_p: 1,
                frequency_penalty: 0.2,
                presence_penalty: 0.1
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || "Brain Sync Failed");
        }

        const data = await response.json();
        const aiText = data.choices[0].message.content;

        // 4. Memory Storage
        memoryBuffer.push({ role: "assistant", content: aiText });

        // 5. Intelligent Delay (Mimics human reading/typing speed)
        const typingSpeed = mode === "ultra" ? 10 : 30; // Ultra mode feels "faster"
        const delay = Math.min(aiText.length * typingSpeed, 2500);
        await new Promise(r => setTimeout(r, delay));

        return aiText;

    } catch (error) {
        console.error("Cognitive Engine Error:", error);
        return "🛑 **CONNECTION ERROR:** I'm having trouble accessing my central database. Please check your API key or connection.";
    }
}

/**
 * Optional: Reset Memory
 */
function resetBrain() {
    memoryBuffer = [];
}

// 📄 PDF / File Support Function
async function getAIResponseWithFile(formData) {
    try {
        const response = await fetch("http://localhost:3000/upload", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("File upload failed");
        }

        const data = await response.json();
        return data.reply;

    } catch (error) {
        console.error("File AI Error:", error);
        return "⚠️ File process korte problem hocche. Backend check koro.";
    }
}