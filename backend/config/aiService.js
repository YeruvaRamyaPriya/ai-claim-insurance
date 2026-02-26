const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.analyzeClaim = async (claimData) => {
  try {
    const prompt = `Analyze this insurance claim for fraud detection and risk assessment:
    
Claim Type: ${claimData.claimType}
Incident Date: ${claimData.incidentDate}
Claim Amount: $${claimData.claimAmount}
Description: ${claimData.description}

Provide:
1. Fraud Score (0-100, where 100 is highest fraud risk)
2. Risk Level (low/medium/high)
3. Brief recommendations

Format response as JSON: {"fraudScore": number, "riskLevel": "low|medium|high", "recommendations": "text"}`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 500
    });

    const analysis = JSON.parse(response.choices[0].message.content);
    return {
      fraudScore: analysis.fraudScore,
      riskLevel: analysis.riskLevel,
      recommendations: analysis.recommendations,
      analyzedAt: new Date()
    };
  } catch (error) {
    console.error('AI Analysis Error:', error);
    return {
      fraudScore: 50,
      riskLevel: 'medium',
      recommendations: 'Manual review required - AI analysis unavailable',
      analyzedAt: new Date()
    };
  }
};
