import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize the Gemini client using environment variables
const apiKey = import.meta.env.VITE_GEMINI_API_KEY

// Create the Gemini client instance
// Using gemini-1.5-flash which is available on the free tier
export const genAI = new GoogleGenerativeAI(apiKey || '')

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

/**
 * Generate AI insights from analytics data
 * @param data - Serialized analytics data to analyze
 * @returns AI-generated insight string
 */
export async function generateInsights(data: string): Promise<string> {
  if (!apiKey) {
    return 'AI Insights unavailable. Please add your VITE_GEMINI_API_KEY to the .env file.'
  }

  const prompt = `You are an analytics expert. Analyze the following analytics data and provide 2-3 concise, actionable insights in plain text. Focus on trends, anomalies, and recommendations. Keep the response under 150 words.

Data:
${data}

Provide your insights directly without any markdown formatting or bullet points.`

  const result = await geminiModel.generateContent(prompt)
  const response = await result.response
  return response.text()
}
