const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.extractClaimDetails = async (documentText, claimDescription) => {
  try {
    const prompt = `Extract the following information from this insurance claim document:

Document Text: ${documentText}
Claim Description: ${claimDescription}

Extract and return JSON with:
- claimAmount: estimated claim amount
- incidentDate: date of incident
- policyNumber: policy number if mentioned
- location: location of incident
- involvedParties: names of people/entities involved
- damageDescription: description of damage
- medicalDetails: medical information if health claim
- repairEstimate: repair cost if auto/property claim

Return only valid JSON.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 800
    });

    const extracted = JSON.parse(response.choices[0].message.content);
    return extracted;
  } catch (error) {
    console.error('NLP Extraction Error:', error);
    return {
      claimAmount: null,
      incidentDate: null,
      policyNumber: null,
      location: null,
      involvedParties: [],
      damageDescription: null,
      medicalDetails: null,
      repairEstimate: null
    };
  }
};

exports.validateClaimEligibility = async (claimData, policyData) => {
  try {
    const prompt = `Validate this insurance claim against policy rules:

Claim Details:
- Type: ${claimData.claimType}
- Amount: $${claimData.claimAmount}
- Date: ${claimData.incidentDate}
- Description: ${claimData.description}

Policy Rules:
- Coverage Limit: $${policyData.coverageLimit || 50000}
- Deductible: $${policyData.deductible || 500}
- Policy Active: ${policyData.isActive !== false}
- Coverage Type: ${claimData.claimType}

Validate:
1. Is claim within coverage limit?
2. Is policy active?
3. Is claim type covered?
4. Any exclusions apply?

Return JSON: {"isValid": boolean, "reason": "string", "approvedAmount": number}`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
      max_tokens: 300
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Validation Error:', error);
    return { isValid: false, reason: 'Validation service unavailable', approvedAmount: 0 };
  }
};
