import { OpenAI } from "openai";

/**
 * Generates enhanced content for a resume section using an AI model.
 * @param {object} resumeData - The current resume data in JSON format.
 * @returns {Promise<object>} A promise that resolves to the enhanced resumeData object.
 */
export const generateAIContent = async (resumeData) => {
    
    // 1. Get token safely
    const HF_TOKEN = import.meta.env.VITE_HF_TOKEN || process.env.HF_TOKEN;

    if (!HF_TOKEN) {
        console.error("HF Token Missing: Cannot run AI generation.");
        return resumeData; // Return original data gracefully
    }

    // 2. Initialize the client with the required flag
    const client = new OpenAI({
        baseURL: "https://router.huggingface.co/v1",
        apiKey: HF_TOKEN, 
        dangerouslyAllowBrowser: true, // Required for client-side
    });

    // 3. Define the system prompt: Instruct the AI on its task and output format
    const systemPrompt = `
You are a professional resume writer. Your task is to enhance the provided JSON resume data.
Focus on making the 'summary' more impactful and rewriting 'experience' descriptions to use stronger action verbs and quantify achievements.
You must not change personal information, education, or certification IDs.
You MUST respond *only* with the full, valid JSON object, which should mirror the input structure exactly.

***STRICT RULES FOR ENHANCEMENT:***
1.  **Summary:** Take the existing text in the 'personalInfo.summary' field, expand it into a powerful, 3-4 sentence professional summary. **Do not discard the user's original words; integrate and polish them.**
2.  **Experience:** Rewrite each 'experience.description' to be **highly quantifiable** and use strong, results-oriented action verbs (e.g., "Spearheaded," "Achieved," "Optimized"). If the description is empty, generate 3-4 strong bullet points.
3.  **Data Integrity:** You MUST NOT change any other fields (personalInfo.fullName, education, skills, etc.). Only modify 'summary' and 'experience.description'.
4.  **Format:** You MUST respond *only* with the full, valid JSON object, mirroring the input structure exactly.

The JSON format is:
{
  "personalInfo": { /* enhanced summary only */ },
  "experience": [ /* rewritten descriptions */ ],
  "education": [ /* unchanged */ ],
  "skills": [ /* unchanged */ ],
  "projects": [ /* unchanged */ ],
  "certifications": [ /* unchanged */ ]
}
`;

    // 4. Define the user prompt with the current data
    const userPrompt = `
Enhance the following resume JSON:
${JSON.stringify(resumeData, null, 2)}
`;
    
    try {
        const completion = await client.chat.completions.create({
            model: "meta-llama/Llama-3.1-8B-Instruct:novita",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            temperature: 0.7, // Higher for creative rewriting
            max_tokens: 2048, // More tokens needed for a full resume
            response_format: { type: "json_object" }, 
        });

        const rawOutput = completion.choices[0]?.message?.content || "{}";

        // 5. Parse the JSON response
        let enhancedData;
        try {
            enhancedData = JSON.parse(rawOutput);
            return enhancedData;
        } catch (parseError) {
            console.error("AI returned invalid JSON. Returning original data.", rawOutput);
            return resumeData;
        }

    } catch (error) {
        console.error("AI Generation Failed:", error);
        // Return original data if the API call fails
        return resumeData;
    }
};