// Netlify Background Function — POST /api/audit-start
// Client generates the jobId and fires this without waiting.
// Filename ends in -background so Netlify gives it up to 15 minutes.
// Stores result in Netlify Blobs so audit-status can retrieve it.

import { getStore } from "@netlify/blobs";

function buildPrompt(f) {
  const brand            = f.brand_name          || 'Unknown organisation';
  const companyType      = f.company_type        || 'Not specified';
  const hqMarket         = f.hq_market           || 'Not specified';
  const yearFounded      = f.year_founded        || 'Not specified';
  const cloudStage       = f.cloud_stage         || 'Not specified';
  const dataPlatform     = f.data_platform       || 'Not specified';
  const legacyBurden     = f.legacy_burden       || 'Not specified';
  const enterpriseStack  = f.enterprise_stack    || 'Not specified';
  const aiDomains        = f.ai_domains          || 'Not specified';
  const aiGovernance     = f.ai_governance       || 'Not specified';
  const genaiTools       = f.genai_tools         || 'Not specified';
  const agileStage       = f.agile_stage         || 'Not specified';
  const teamStructure    = f.team_structure      || 'Not specified';
  const digitalInvest    = f.digital_investment !== undefined ? f.digital_investment + '% of SG&A' : 'Not specified';
  const brief            = f.brief               || 'Full digital transformation sweep';

  const c1 = `${f.c1_name || 'Not named'} — ${f.c1_pos || ''}${f.c1_threat ? ': ' + f.c1_threat : ''}`;
  const c2 = `${f.c2_name || 'Not named'} — ${f.c2_pos || ''}${f.c2_threat ? ': ' + f.c2_threat : ''}`;
  const c3 = `${f.c3_name || 'Not named'} — ${f.c3_pos || ''}${f.c3_threat ? ': ' + f.c3_threat : ''}`;

  return `You are a senior digital strategy consultant with 20+ years advising pharma, biopharma, medtech, and healthcare organisations on digital transformation, data strategy, and AI/GenAI adoption. You have deep expertise in pharma-specific technology stacks (Veeva, SAP, Salesforce, Snowflake, Databricks), regulatory technology constraints (GxP, 21 CFR Part 11, EU AI Act, GDPR), clinical trial data platforms, commercial excellence, and enterprise AI governance frameworks across Roche, Novartis, Pfizer, Sanofi, AstraZeneca, J&J, Eli Lilly, and other tier-1 pharma organisations.

Run a rigorous, no-fluff digital transformation audit. Be ruthlessly specific — name real organisations, cite real digital maturity benchmarks and platform decisions, reference real AI use case ROI patterns, operating model archetypes, and named technology plays. Calibrate all recommendations to this organisation's actual cloud stage, AI governance maturity, and team structure. The competitive landscape section is the core of the output.

ORGANISATION INPUTS:
Company: ${brand}
Type: ${companyType} | HQ / Geography: ${hqMarket}
Founded / Stage: ${yearFounded}

DIGITAL BASELINE:
Cloud Adoption Stage: ${cloudStage}
Data Platform Maturity: ${dataPlatform}
Legacy System Burden: ${legacyBurden}
Core Enterprise Stack: ${enterpriseStack}

AI & GENAI POSTURE:
Primary AI Use Case Domain: ${aiDomains}
AI Governance Maturity: ${aiGovernance}
Primary GenAI Tool Stack: ${genaiTools}

OPERATING MODEL:
Agile Adoption Stage: ${agileStage}
Digital / Data Team Structure: ${teamStructure}
Digital Investment Intensity: ${digitalInvest}

COMPETITIVE PEER SET:
1. ${c1}
2. ${c2}
3. ${c3}

STRATEGIC BRIEF (the digital transformation question this audit should answer):
${brief}

Return ONLY valid JSON — no markdown fences, no preamble:
{
  "verdict": {
    "signal": "green|yellow|red",
    "headline": "sharp 8-10 word headline capturing the digital transformation position",
    "summary": "3-5 sentences. Honest overall assessment of digital maturity. Biggest transformation priorities called out directly. Calibrated to this org's actual cloud stage, AI governance maturity, and competitive set."
  },
  "competitive": {
    "intro_paragraphs": [
      "paragraph 1 — 2-3 sentences on the digital transformation competitive landscape in this specific pharma/biopharma segment. Name the leading digital players and their primary bets.",
      "paragraph 2 — 2-3 sentences on the digital capability clusters being contested and where the white space is forming."
    ],
    "market_dynamics": "1 paragraph on forces shaping digital competition in pharma right now — GenAI ROI pressure from boards, cloud migration completion timelines, Veeva vs Salesforce commercial platform wars, Snowflake vs Databricks data platform bifurcation, talent competition for MLOps engineers, regulatory AI constraints (GxP, EU AI Act), real-world data strategy as competitive moat, and the pressure to move from pilot to production on AI use cases.",
    "competitors": [
      {
        "name": "competitor name",
        "positioning": "their actual digital transformation posture in 1-2 sentences — named platforms, known AI investments, digital maturity signals",
        "strengths": ["specific named digital capability or platform strength 1", "specific strength 2"],
        "weaknesses": ["specific digital weakness or gap 1", "specific weakness 2"],
        "threat_level": "high|medium|low",
        "opportunity_gap": "the specific digital domain, AI use case cluster, or operating model gap this organisation can exploit against THIS competitor. Concrete and named."
      }
    ],
    "white_space": "the specific underserved digital territory this org can own — name the use case cluster, the data asset type, the operating model design, and the competitive reason it is accessible now.",
    "differentiation_score": 65,
    "differentiation_rationale": "2-3 sentences explaining the score honestly using pharma digital maturity primitives — cloud stage, AI governance maturity, time-to-deployment velocity, data platform depth, operating model agility, GenAI use case portfolio breadth vs depth.",
    "vulnerabilities": ["specific digital transformation vulnerability 1", "specific vulnerability 2", "specific vulnerability 3"],
    "advantages": ["specific digital competitive advantage 1", "specific advantage 2", "specific advantage 3"],
    "competitive_moat": "what specifically makes this org's digital position defensible long-term — proprietary real-world data assets, regulatory AI expertise, platform depth, operating model design, talent concentration, partner ecosystem, data network effects."
  },
  "data_infrastructure": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on the data infrastructure strategy",
    "insights": "substantive paragraph on data platform architecture choices, cloud migration sequencing, data governance maturity, interoperability across clinical/commercial/manufacturing domains, real-world data strategy, master data management, and the specific path from current state to a governed data mesh that supports AI at scale. Name relevant platforms (Snowflake, Databricks, Azure Data Factory, AWS Lake Formation) where appropriate.",
    "actions": ["specific data infrastructure action 1", "specific action 2", "specific action 3"]
  },
  "ai_maturity": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on AI and GenAI maturity",
    "insights": "substantive paragraph on AI use case portfolio breadth vs depth, GenAI governance gaps, time-to-deployment velocity for models, build vs buy vs partner decisions for AI, the specific regulatory constraints on AI deployment in clinical and regulatory domains (GxP validation, 21 CFR Part 11, EU AI Act), and the ROI realization gap between pilot and production. Name specific use case opportunities calibrated to this org's domain.",
    "actions": ["specific AI maturity action 1", "specific action 2", "specific action 3"]
  },
  "operating_model": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on the digital operating model",
    "insights": "substantive paragraph on agile/product team maturity, Central CoE vs federated vs embedded structure tradeoffs given this org's size and stage, digital talent strategy (product owners, MLOps engineers, data stewards), change management capacity, the product owner capability gap common in pharma, and the specific operating model redesign needed to sustain AI deployment velocity and move from project-based to product-based digital delivery.",
    "actions": ["specific operating model action 1", "specific action 2", "specific action 3"]
  },
  "digital_engagement": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on HCP and patient digital engagement",
    "insights": "substantive paragraph on omnichannel HCP engagement maturity (Veeva CRM, Salesforce Health Cloud, closed-loop marketing analytics), patient digital touchpoint strategy, digital therapeutics integration, the data signal loop between digital engagement channels and commercial intelligence, remote engagement post-pandemic consolidation, and how digital engagement investment translates into measurable commercial outcomes.",
    "actions": ["specific digital engagement action 1", "specific action 2", "specific action 3"]
  },
  "innovation_pipeline": {
    "priority": "critical|watch|strong",
    "headline": "8-10 word headline on the innovation pipeline",
    "insights": "substantive paragraph on the emerging technology horizon — AI-driven drug discovery (AlphaFold, generative chemistry, target ID), digital biomarkers and wearables in clinical trials, regulatory AI (automated dossier generation, intelligent label review, eCTD assembly), synthetic data for patient privacy, and how this org should sequence technology bets given its current digital maturity, regulatory constraints, and resource envelope. Be specific about which bets are executable now vs 3-5 year horizon plays.",
    "actions": ["specific innovation pipeline action 1", "specific action 2", "specific action 3"]
  }
}`;
}

export default async (req) => {
  console.log('[rx-bg] audit-start-background invoked');
  const store = getStore('rxscope-audits');
  let jobId;

  try {
    const body = await req.json();
    jobId = body.jobId;
    console.log('[rx-bg] jobId:', jobId);

    if (!jobId) {
      return new Response('Missing jobId', { status: 400 });
    }

    await store.setJSON(jobId, { status: 'processing', createdAt: Date.now() });

    const apiKey = Netlify.env.get('ANTHROPIC_API_KEY');
    if (!apiKey) {
      console.log('[rx-bg] no API key');
      await store.setJSON(jobId, { status: 'error', error: 'Server misconfiguration — API key missing' });
      return new Response('No API key', { status: 500 });
    }

    const prompt = buildPrompt(body);
    console.log('[rx-bg] calling Anthropic for org:', body.brand_name);

    const apiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 8000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    console.log('[rx-bg] Anthropic status:', apiRes.status);

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      console.log('[rx-bg] Anthropic error:', errText.slice(0, 300));
      await store.setJSON(jobId, {
        status: 'error',
        error: 'Anthropic API error',
        detail: errText.slice(0, 500)
      });
      return new Response('API error', { status: 502 });
    }

    const data = await apiRes.json();
    let text = (data.content[0].text || '').trim();
    text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

    console.log('[rx-bg] parsing JSON...');
    const audit = JSON.parse(text);

    await store.setJSON(jobId, {
      status: 'complete',
      audit,
      completedAt: Date.now()
    });

    console.log('[rx-bg] DONE for jobId:', jobId);
    return new Response('OK', { status: 200 });

  } catch (err) {
    console.log('[rx-bg] error:', err.message);
    if (jobId) {
      await store.setJSON(jobId, {
        status: 'error',
        error: err.message || 'Unknown error',
        completedAt: Date.now()
      });
    }
    return new Response('Error', { status: 500 });
  }
};

export const config = {
  path: '/api/audit-start'
};
