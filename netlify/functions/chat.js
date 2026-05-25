// Netlify function — POST /api/chat
// Scenario mode chat. Sync function — Haiku responses are fast enough.

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405, headers: { 'Content-Type': 'application/json' }
    });
  }

  const apiKey = Netlify.env.get('ANTHROPIC_API_KEY');
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Server misconfiguration' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { messages, audit, formData } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400, headers: { 'Content-Type': 'application/json' }
      });
    }

    const brand        = formData?.brand_name       || 'Unknown organisation';
    const companyType  = formData?.company_type     || '';
    const hqMarket     = formData?.hq_market        || '';
    const cloudStage   = formData?.cloud_stage      || '';
    const dataPlatform = formData?.data_platform    || '';
    const aiDomains    = formData?.ai_domains       || '';
    const aiGovernance = formData?.ai_governance    || '';
    const agileStage   = formData?.agile_stage      || '';
    const teamStruct   = formData?.team_structure   || '';

    const systemCtx = `You are a senior digital strategy consultant specialising in pharma and biopharma digital transformation. The organisation has just run a digital maturity audit and is now stress-testing strategic decisions.

ORGANISATION: ${brand}
TYPE: ${companyType} | HQ: ${hqMarket}
CLOUD STAGE: ${cloudStage} | DATA PLATFORM: ${dataPlatform}
PRIMARY AI DOMAIN: ${aiDomains} | AI GOVERNANCE: ${aiGovernance}
AGILE STAGE: ${agileStage} | TEAM STRUCTURE: ${teamStruct}

FULL AUDIT:
${JSON.stringify(audit)}

ALL FORM DATA:
${JSON.stringify(formData)}

Be direct, specific, and honest. Use the audit data as your foundation. Every recommendation must be calibrated to this organisation's actual cloud maturity, AI governance stage, team structure, and competitive peer set.

Use real pharma digital transformation vocabulary: digital maturity index, data mesh, GxP validation, 21 CFR Part 11, Veeva CRM, Snowflake Cortex, data lake vs data mesh, agile at scale, product operating model, AI governance framework, responsible AI, model risk management, omnichannel HCP engagement, digital biomarkers, real-world data, synthetic data, AI-driven drug discovery, regulatory AI, build vs buy vs partner, time-to-deployment, MLOps, GenAI ROI realisation, change management capacity, digital talent density.

Avoid generic advice. Give the sharp, practitioner answer a DS&O lead or Chief Digital Officer would actually respect. Keep responses to 2-4 focused paragraphs — dense, not padded.

Use **bold** for key terms, numbers, or named platforms that matter.`;

    const apiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1400,
        system: systemCtx,
        messages: messages
      })
    });

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      return new Response(JSON.stringify({ error: 'Anthropic API error', detail: errText.slice(0, 200) }), {
        status: 502, headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await apiRes.json();
    const reply = data.content[0].text;

    return new Response(JSON.stringify({ reply }), {
      status: 200, headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      error: 'Chat failed',
      message: err.message || 'Unknown error'
    }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

export const config = {
  path: '/api/chat'
};
