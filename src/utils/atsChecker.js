import { OpenAI } from "openai";

/**
 * Analyzes a resume using an AI model to provide an ATS score and feedback.
 * @param {object} resumeData - The resume data in JSON format.
 * @returns {Promise<{total: number, feedback: string[]}>} A promise that resolves to an object 
 * containing the total score (0-100) and an array of feedback strings.
 */
export const checkAtsScore = async (resumeData) => {
    
    // 1. Get token safely inside the function
    const HF_TOKEN = import.meta.env.VITE_HF_TOKEN || process.env.HF_TOKEN;

    if (!HF_TOKEN) {
        console.error("HF Token Missing: Cannot run ATS check.");
        return {
            total: 0,
            feedback: ["🚨 Setup Error: The VITE_HF_TOKEN is missing. Please check your .env file and restart your dev server."],
        };
    }
    
    // 2. Initialize the client (Delayed Initialization)
    const client = new OpenAI({
        baseURL: "https://router.huggingface.co/v1",
        apiKey: HF_TOKEN, 
        dangerouslyAllowBrowser: true,
    });

    // 3. Define the system prompt (The AI's instructions)
    // In src/utils/atsChecker.js

const systemPrompt = `
You are an intelligent and strict **ATS (Applicant Tracking System) evaluator**.
Your primary task is to assess the resume for **keyword and relevance matching**, assuming the user is applying for a job title closely related to their 'personalInfo.title'.

Your score (0-100) must be based on the following weighted criteria:
1.  **Keyword Matching (60%):** Identify relevant skills and industry terms in the 'experience' and 'summary' sections. Score higher if these keywords are present and repeated appropriately.
2.  **Formatting/Readability (20%):** Assess list formatting, date consistency, and section clarity.
3.  **Quantification (20%):** Check if experience descriptions use metrics and quantifiable results (e.g., "Increased sales by 15%").

Your feedback should be 3-4 actionable points, specifically addressing **missing keywords or industry jargon** relevant to the user's field.

You MUST respond *only* with a valid JSON object. Do not include any other text, preamble, or explanations.

The JSON format must be:
{
  "total": number,
  "feedback": ["string", "string", "string"]
}
`;

    // 4. Define the user prompt (The data to be analyzed)
    const userPrompt = `
Analyze the following resume JSON:
${JSON.stringify(resumeData, null, 2)}
`;
    
    try {
        // 5. Make API call to Hugging Face’s OpenAI-compatible endpoint
        const completion = await client.chat.completions.create({
            model: "meta-llama/Llama-3.1-8B-Instruct:novita", // Your preferred model
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 600,
            response_format: { type: "json_object" }, 
        });

        const rawOutput = completion.choices[0]?.message?.content || "{}";

        // 6. Parse and return the JSON response
        let parsed;
        try {
            parsed = JSON.parse(rawOutput);
        } catch (parseError) {
            console.error("Error parsing AI response JSON:", parseError, rawOutput);
            return {
                total: 0,
                feedback: ["Couldn't parse AI feedback. Try again."],
            };
        }

        return {
            total: parsed?.total || 0,
            feedback: parsed?.feedback || ["AI returned incomplete data."],
        };

    } catch (error) {
        console.error("Error during external AI ATS check:", error);

        // This catches API errors (e.g., network failure, invalid key)
        return {
            total: 0,
            feedback: ["AI analysis failed. Please try again later."],
        };
    }
};