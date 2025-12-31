
const getBestGeminiModel = async (apiKey) => {
  try {
    const listResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );

    if (!listResponse.ok) {
      const errorData = await listResponse.json();
      throw new Error(errorData.error?.message || "Failed to list models");
    }

    const data = await listResponse.json();
    const models = data.models || [];

    // Find first model that supports generateContent
    const model = models.find(m =>
      m.supportedGenerationMethods?.includes("generateContent")
    );

    if (!model) {
      throw new Error("No suitable Gemini model found that supports generateContent.");
    }

    return model.name; // e.g., "models/gemini-1.5-flash"
  } catch (error) {
    console.error("Error fetching models:", error);
    // Fallback if list fails
    return "models/gemini-1.5-flash-latest";
  }
};

export const analyzeResume = async (resumeText) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey.startsWith("YOUR_GEMINI_API_KEY") || apiKey.length < 10) {
    throw new Error("Gemini API key is missing or invalid. Please configure a valid API key in your .env file.");
  }

  try {
    const modelName = await getBestGeminiModel(apiKey);
    console.log("Using Gemini model:", modelName);

    const prompt = `
      You are an expert ATS (Applicant Tracking System) and Resume Coach. 
      Analyze the following resume text and provide a structured JSON response.
      
      Resume Text:
      "${resumeText}"

      Output requirements (Strict JSON format only, no markdown backticks):
      {
        "atsScore": number (0-100),
        "summary": "Brief analysis summary",
        "missingSkills": ["skill1", "skill2"],
        "formattingIssues": ["issue1", "issue2"],
        "keyStrengths": ["strength1", "strength2"],
        "improvementTips": ["tip1", "tip2"]
      }
    `;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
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
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "API request failed");
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    // Clean up markdown if present
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI Analysis Error Details:", error);

    // Pass through specific API errors
    if (error.message.includes("API key")) {
      throw new Error("Gemini API key is invalid or expired.");
    }

    throw new Error(`Analysis failed: ${error.message}`);
  }
};
