# Tekravio Use Case Map

This map outlines the strategic deployment of Claude across Tekravio’s three business verticals. By selecting the correct model, access tier, and API feature set, each vertical can maximize performance while managing API spend.

---

## 1. Tekravio Studio (Client Consulting)
*Tekravio Studio designs, builds, and deploys custom software systems for enterprise clients.*

### Recommended Architecture & Tooling
* **Primary Model**: **Claude Sonnet 4.6** (for daily development, code review, and automated testing) and **Claude Opus 4.8** (for complex software architecture design, security reviews, and refactoring planning).
* **Access Method**: Direct Developer API integrated with tools like Cursor, VS Code (using Claude extensions), and the **Claude Code CLI** for autonomous repository-level engineering tasks.
* **Core Features**:
  * **Code Reviews & Test Generation**: Automated PR review scripts that trigger on GitHub actions, using Claude to verify syntax, security vulnerabilities, and generate unit tests.
  * **Interactive Document Generation**: Generating system architecture documentation and API specs directly from codebase reviews.
  * **Sprint Planning Assistance**: Reading user stories in JIRA, mapping dependencies, and generating initial engineering task outlines.

### Cost Estimate & Mathematical Workings
* **Scenario**: A team of 15 developers using Claude Sonnet 4.6 heavily inside their IDE/CLI environments.
* **Daily Usage per Developer**: 50 code queries/day. 
* **Prompt Caching strategy**: Code projects use a cached system instruction and file context averaging **30,000 tokens**. In 50 daily requests, the cache is updated (write) 5 times, and read (hit) 45 times.
* **Cost Parameters (Sonnet 4.6)**: 
  * Input standard rate: $3.00 / million tokens.
  * Cache Write: $3.00 / million tokens.
  * Cache Read (Hit): $0.30 / million tokens (90% discount).
  * Output standard rate: $15.00 / million tokens.
* **Daily Input Cost per Developer**:
  $$\text{Cache Writes} = 5 \times 0.03\text{ MTok} \times \$3.00 = \$0.45$$
  $$\text{Cache Reads} = 45 \times 0.03\text{ MTok} \times \$0.30 = \$0.405$$
  $$\text{Total Daily Input Cost} = \$0.45 + \$0.405 = \$0.855$$
* **Daily Output Cost per Developer**:
  * Average response size: 800 tokens.
  * Total daily output: $50 \times 800 = 40,000\text{ tokens} = 0.04\text{ MTok}$.
  $$\text{Total Daily Output Cost} = 0.04\text{ MTok} \times \$15.00 = \$0.60$$
* **Monthly Total for Studio**:
  * 15 developers, 20 working days/month.
  $$\text{Monthly Cost} = 15 \times 20 \times (\$0.855 + \$0.60) = 300 \times \$1.455 = \$436.50\text{ / month}$$
* **Periodic Code Audits (Batch API)**:
  * 5 massive monthly codebase audits (1.5M tokens input, 20k tokens output per audit) using Batch API (50% discount).
  $$\text{Batch Input Cost} = 5 \times 1.5\text{ MTok} \times \$1.50 = \$11.25$$
  $$\text{Batch Output Cost} = 5 \times 0.02\text{ MTok} \times \$7.50 = \$0.75$$
  $$\text{Total Batch Auditing Cost} = \$12.00$$
* **Total Monthly Studio Estimate**: **$448.50 / month**

---

## 2. Tekravio Academy (Training)
*Tekravio Academy trains the next generation of software engineers and AI professionals.*

### Recommended Architecture & Tooling
* **Primary Model**: **Claude Haiku 4.5** (for student chat assistants and real-time mentor simulation) and **Claude Sonnet 4.6** (for grading and detailed assignment reviews).
* **Access Method**: Consumer **Team Plan** for instructors (to share prompts, rubrics, and lessons in Projects) and **Developer API** integrated into the Academy’s Learning Management System (LMS) for student sandbox features.
* **Core Features**:
  * **Mentor Simulation**: A chatbot built into the learning portal that helps students debug their code by asking guiding questions rather than just writing the fix for them.
  * **Assignment Evaluation**: Automated grading script that reads student submissions, compares them to a standard rubric, and generates detailed formatting and logic reports.

### Cost Estimate & Mathematical Workings
* **Scenario**: 100 active students using the Mentor Chatbot daily + 200 coding assignments graded per month.
* **Student Chatbot (Haiku 4.5)**:
  * Each student averages 20 messages/day.
  * Average chat thread context size (including prompt caching history): **6,000 tokens**.
  * Caching structure: 1 cache write per session, 19 cache reads.
  * Input standard rate: $1.00 / MTok. Cache read: $0.10 / MTok. Output: $5.00 / MTok.
  $$\text{Input Cost} = (1 \times 0.006\text{ MTok} \times \$1.00) + (19 \times 0.006\text{ MTok} \times \$0.10) = \$0.006 + \$0.0114 = \$0.0174\text{ / student-day}$$
  * Output size: 300 tokens/msg. Total output: $20 \times 300 = 6,000\text{ tokens} = 0.006\text{ MTok}$.
  $$\text{Output Cost} = 0.006\text{ MTok} \times \$5.00 = \$0.03\text{ / student-day}$$
  * Monthly student chatbot cost (20 learning days/month):
    $$100\text{ students} \times 20\text{ days} \times (\$0.0174 + \$0.03) = 2,000 \times \$0.0474 = \$94.80\text{ / month}$$
* **Assignment Grading (Sonnet 4.6)**:
  * 200 submissions/month. Average context (student code + rubric): 15,000 tokens. Output review: 1,000 tokens.
  $$\text{Grading Input Cost} = 200 \times 0.015\text{ MTok} \times \$3.00 = \$9.00$$
  $$\text{Grading Output Cost} = 200 \times 0.001\text{ MTok} \times \$15.00 = \$3.00$$
  $$\text{Total Grading Cost} = \$12.00\text{ / month}$$
* **Total Monthly Academy Estimate**: **$106.80 / month**

---

## 3. Tekravio Labs (Products)
*Tekravio Labs builds proprietary AI SaaS products. The core product is "DocuAudit AI", a regulatory compliance checker for legal contracts.*

### Recommended Architecture & Tooling
* **Primary Model**: **Claude Sonnet 4.6** (for initial ingestion, OCR alignment, and standard compliance audits) and **Claude Opus 4.8** (for highly complex contract logic, legal risk analysis, and final audit reporting).
* **Access Method**: Developer API accessed via **AWS Bedrock** for enterprise-grade SOC2 compliance, data residency guarantees, and dedicated throughput.
* **Core Features**:
  * **Extended Thinking (Opus 4.8)**: Activated on complex contract clauses (e.g., cross-border indemnification limits) to verify compliance against conflicting state laws.
  * **Multimodal Document Ingestion**: Claude's vision system processes scanned PDF contracts, extracting tables, handwritten edits, and signed segments.

### Cost Estimate & Mathematical Workings
* **Scenario**: Ingesting and auditing 5,000 contracts/month.
* **Document Specifications**: Average contract is 120,000 tokens (~90 pages of text + visual tables).
* **Routing Strategy**: 
  * 90% (4,500 documents) routed to Sonnet 4.6 for standard auditing.
  * 10% (500 documents) routed to Opus 4.8 for deep compliance checking with Extended Thinking.
* **Sonnet 4.6 Processing (4,500 docs)**:
  * Input tokens: 120,000 tokens. Output summary: 2,500 tokens.
  $$\text{Input Cost} = 4,500 \times 0.12\text{ MTok} \times \$3.00 = \$1,620.00$$
  $$\text{Output Cost} = 4,500 \times 0.0025\text{ MTok} \times \$15.00 = \$168.75$$
  $$\text{Sonnet Subtotal} = \$1,788.75$$
* **Opus 4.8 Processing (500 docs)**:
  * Input tokens: 120,000 tokens.
  * Output: 5,000 tokens (includes 3,500 thinking tokens + 1,500 final audit response).
  $$\text{Input Cost} = 500 \times 0.12\text{ MTok} \times \$5.00 = \$300.00$$
  $$\text{Output Cost} = 500 \times 0.005\text{ MTok} \times \$25.00 = \$62.50$$
  $$\text{Opus Subtotal} = \$362.50$$
* **Total Monthly Labs Estimate**: **$2,151.25 / month**
