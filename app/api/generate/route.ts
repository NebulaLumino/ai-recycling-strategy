import OpenAI from 'openai';

function getClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(request: Request) {
  try {
    const { inputs } = await request.json();

    const prompt = `You are a world-class waste management expert and circular economy strategist. Based on the following inputs, generate a comprehensive recycling and waste diversion strategy plan.

INPUTS:
${inputs}

Please provide your response in this exact format:

## ♻️ Recycling & Waste Diversion Strategy

### Current Waste Profile Analysis
[Analysis of the waste stream and current diversion rates based on inputs]

### 📊 Waste Composition Breakdown

#### Organic Waste
[Food waste, green waste analysis and diversion potential]

#### Recyclable Materials
[Paper, plastic, glass, metal breakdown and market values]

#### Hazardous Waste
[Special handling requirements and disposal options]

#### Residual Waste
[What remains after diversion and treatment options]

### 🎯 Diversion Goals

#### Current Rate
[Current waste diversion percentage and what's working]

#### Target Rate
[Recommended target with timeline]

#### Key Materials to Focus On
[Highest-impact materials to prioritize]

### ♻️ Recycling Program Design

#### Collection System
[Curbside, drop-off, multi-stream vs. single-stream recommendations]

#### Processing Infrastructure
[MRF (Materials Recovery Facility) requirements]

#### End Markets
[Finding buyers for recycled materials]

### 🏭 Waste Reduction Initiatives

#### Source Reduction
[Preventing waste at the source]

#### Reuse Programs
[Repair cafes, reuse centers, deposit-return schemes]

#### Composting / Anaerobic Digestion
[Organic waste processing options]

### 💰 Financial Plan

#### Implementation Costs
[Capital and operational costs]

#### Revenue Streams
[Material sales, avoided landfill costs, carbon credits]

#### Grant & Funding Opportunities
[Government programs, foundations, EPR schemes]

### 📅 Implementation Roadmap

#### Phase 1: Quick Wins (0-6 months)
[Immediate improvements with high impact]

#### Phase 2: System Upgrades (6-18 months)
[Infrastructure and program development]

#### Phase 3: Advanced Diversion (18-36 months)
[Advanced processing and circular economy initiatives]

### 📈 KPIs & Monitoring
[Key metrics, reporting cadence, and tools]

### 🏆 Circular Economy Opportunities
[Upcycling, product-as-service, extended producer responsibility]

Be specific with diversion percentages, costs, tonnage targets, and actionable timelines.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are a world-class waste management expert and circular economy strategist.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const result = completion.choices[0]?.message?.content || 'No response generated.';
    return Response.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
