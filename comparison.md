# Claude Model Family Comparison Table

Below is the structured comparison table for the Claude model family as of mid-2026. This reference details specifications, token pricing, speed, availability, and optimal workloads.

| Model Tier | Full API String | Context Window | Input Cost (per M tokens) | Output Cost (per M tokens) | Average Latency / Speed | Primary Use Case | Channel Availability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 🚀 **Claude Opus 4.8** (Frontier Tier) | `claude-opus-4-8` | **1,000,000 tokens** *(~750,000 words / ~2,500 pages)* | **$5.00** | **$25.00** | **15 - 25 tps** *(Fast Mode: 50+ tps @ 2x cost)* | Advanced logic, multi-step math, research, complex codebases | Claude.ai (Pro/Enterprise), Anthropic API, AWS Bedrock, GCP Vertex AI |
| ⚡ **Claude Sonnet 4.6** (Balanced Tier) | `claude-sonnet-4-6` | **1,000,000 tokens** *(~750,000 words / ~2,500 pages)* | **$3.00** | **$15.00** | **70 - 100 tps** | Software engineering, CLI agents, data extraction, document search | Claude.ai (Free/Pro/Team/Ent), Anthropic API, AWS Bedrock, GCP Vertex AI |
| 🔵 **Claude Haiku 4.5** (Fast & Lean) | `claude-haiku-4-5-20251001` | **200,000 tokens** *(~150,000 words / ~500 pages)* | **$1.00** | **$5.00** | **150+ tps** | High-volume support, real-time chat, simple content parsing | Claude.ai (Free), Anthropic API, AWS Bedrock, GCP Vertex AI |
| 👑 **Claude Fable 5** (Ultra-Frontier) | `claude-fable-5` | **1,000,000 tokens** *(~750,000 words / ~2,500 pages)* | **$10.00** | **$50.00** | **10 - 18 tps** | Long-horizon agentic task execution, autonomous research planning | Anthropic API (Limited Access), Enterprise custom plans |

---

### Important Cost-saving Modifiers (API-only)
1. **Prompt Caching**: 
   - **Cache Write Cost**: Standard input token rate.
   - **Cache Read (Hit) Cost**: **10%** of standard input token rate ($0.10/M for Haiku 4.5, $0.30/M for Sonnet 4.6, $0.50/M for Opus 4.8). 
   - *Requires context length above 1024 tokens for Sonnet/Opus, and 2048 tokens for Haiku.*
2. **Batch API**: 
   - **Discount**: **50% off** standard input and output pricing.
   - **Latency**: Up to 24 hours. Great for batch processing, translation, and offline codebase audits.
3. **Inference Geography**: 
   - Specifying US-only inference (`inference_geo: "us"`) applies a **1.1x multiplier** to standard rates but guarantees compliance and local processing.
