const OpenAI = require('openai');
const Claim = require('../models/Claim');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.detectFraud = async (claimData, userHistory, extractedData) => {
  try {
    const recentClaims = await Claim.find({ 
      userId: claimData.userId 
    }).sort({ createdAt: -1 }).limit(5);

    const prompt = `Analyze this insurance claim for fraud indicators:

Current Claim:
- Type: ${claimData.claimType}
- Amount: $${claimData.claimAmount}
- Date: ${claimData.incidentDate}
- Description: ${claimData.description}

Extracted Document Data:
${JSON.stringify(extractedData, null, 2)}

User History:
- Total Previous Claims: ${recentClaims.length}
- Recent Claims: ${recentClaims.map(c => `$${c.claimAmount} (${c.claimType})`).join(', ')}

Fraud Indicators to Check:
1. Duplicate claims (same incident, multiple submissions)
2. Inflated amounts (compared to typical claims)
3. Inconsistent information (description vs documents)
4. Suspicious timing (multiple claims in short period)
5. Document authenticity concerns
6. Unusual claim patterns

Return JSON:
{
  "fraudScore": 0-100,
  "riskLevel": "low|medium|high",
  "fraudIndicators": ["list of concerns"],
  "recommendations": "action to take",
  "requiresInvestigation": boolean
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 600
    });

    const analysis = JSON.parse(response.choices[0].message.content);
    
    if (analysis.fraudScore > 70) {
      analysis.riskLevel = 'high';
      analysis.requiresInvestigation = true;
    } else if (analysis.fraudScore > 40) {
      analysis.riskLevel = 'medium';
    } else {
      analysis.riskLevel = 'low';
    }

    return {
      ...analysis,
      analyzedAt: new Date()
    };
  } catch (error) {
    console.error('Fraud Detection Error:', error);
    return {
      fraudScore: 50,
      riskLevel: 'medium',
      fraudIndicators: ['Analysis unavailable'],
      recommendations: 'Manual review required',
      requiresInvestigation: true,
      analyzedAt: new Date()
    };
  }
};

exports.checkDuplicateClaims = async (userId, claimData) => {
  const similarClaims = await Claim.find({
    userId,
    claimType: claimData.claimType,
    incidentDate: {
      $gte: new Date(new Date(claimData.incidentDate).getTime() - 7 * 24 * 60 * 60 * 1000),
      $lte: new Date(new Date(claimData.incidentDate).getTime() + 7 * 24 * 60 * 60 * 1000)
    },
    claimAmount: {
      $gte: claimData.claimAmount * 0.8,
      $lte: claimData.claimAmount * 1.2
    }
  });

  return similarClaims.length > 0;
};
