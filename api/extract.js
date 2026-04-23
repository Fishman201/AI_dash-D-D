export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Invalid input text' });
    }

    // Heuristics-based extraction simulating an LLM parsing the brief
    const extractedData = {
      title: extractField(text, /(?:Title|Project Name|Initiative):\s*([^\n]+)/i),
      sector: extractField(text, /(?:Sector|Industry):\s*([^\n]+)/i),
      bu: extractField(text, /(?:Business Unit|BU|Department):\s*([^\n]+)/i),
      functionArea: extractField(text, /(?:Function):\s*([^\n]+)/i),
      contact: extractField(text, /(?:Primary Contact|Contact|Owner Name):\s*([^\n]+)/i),
      description: extractField(text, /(?:Description|Overview|Brief description):\s*([\s\S]*?)(?:\n\n|\n[A-Z][a-z]+:|$)/i),
      justification: extractField(text, /(?:Justification|Why AI\?|Rationale):\s*([\s\S]*?)(?:\n\n|\n[A-Z][a-z]+:|$)/i),
      b_owner: extractField(text, /(?:Business Owner):\s*([^\n]+)/i),
      t_owner: extractField(text, /(?:Technical Owner):\s*([^\n]+)/i),
      r_owner: extractField(text, /(?:Risk Owner):\s*([^\n]+)/i),
      d_owner: extractField(text, /(?:Data Owner):\s*([^\n]+)/i),
    };

    // Clean up multiline extracts
    if (extractedData.description) extractedData.description = extractedData.description.trim();
    if (extractedData.justification) extractedData.justification = extractedData.justification.trim();

    return res.status(200).json(extractedData);
  } catch (err) {
    console.error('Extraction API Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

function extractField(text, regex) {
  const match = text.match(regex);
  return match && match[1] ? match[1].trim() : '';
}
