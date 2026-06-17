# 🥤 BevInsight AI

> AI-Powered FMCG Analytics Assistant for Sales, Promotions, Inventory, and Business Decision Intelligence

---

## 📌 Overview

BevInsight AI is an intelligent analytics platform designed for FMCG organizations in the beverages sector. The platform allows business users to ask natural language questions and receive accurate, data-driven insights without writing SQL queries or manually analyzing dashboards.

The system leverages a multi-agent AI architecture to convert business questions into validated SQL queries, execute them on structured datasets, and generate executive-ready insights.

---

## 🎯 Problem Statement

Business users frequently need answers to questions such as:

- Which promotion generated the highest revenue uplift?
- Which products are frequently out of stock?
- How do sales compare across regions?
- Which campaign delivered the highest ROI?
- What inventory risks should we address?

Traditionally, these requests require:

- SQL expertise
- Analyst intervention
- Dashboard navigation
- Manual report generation

BevInsight AI enables self-service analytics through conversational AI.

---

## 🚀 Key Features

### Sales Analytics
- Revenue trends
- Product performance
- Regional comparisons
- Growth analysis

### Promotion Analytics
- Promotion effectiveness
- Revenue uplift measurement
- Campaign impact analysis
- ROI tracking

### Inventory Analytics
- Stockout detection
- Overstock identification
- Inventory movement analysis
- Reorder monitoring

### Executive Insights
- Automated summaries
- Business recommendations
- KPI reporting
- Decision support

---

## 🏗 Architecture

```text
User Question
      │
      ▼
 Intent Agent
      │
      ▼
 SQL Generation Agent
      │
      ▼
 SQL Validation Agent
      │
      ▼
 PostgreSQL Database
      │
      ▼
 Insight Generation Agent
      │
      ▼
 Executive Summary Agent
      │
      ▼
 Final Response
```

### Multi-Agent Workflow

#### Intent Agent
- Understands user questions
- Identifies metrics and filters
- Classifies business intent

#### SQL Generation Agent
- Converts natural language to SQL
- Generates optimized queries

#### SQL Validation Agent
- Validates syntax
- Checks business logic
- Prevents unsafe queries

#### Insight Agent
- Interprets query results
- Generates business observations

#### Executive Summary Agent
- Produces stakeholder-ready summaries
- Highlights key recommendations

---

## 📊 Dataset Design

### Product Master

| Column | Description |
|----------|-------------|
| Product_ID | Unique Product Identifier |
| Product_Name | Beverage Name |
| Category | Product Category |
| Brand | Brand Name |
| Launch_Date | Product Launch Date |

### Store Master

| Column | Description |
|----------|-------------|
| Store_ID | Unique Store Identifier |
| Region | Geographic Region |
| City | Store Location |
| Store_Format | Supermarket / Hypermarket |

### Sales & Promotions

| Column | Description |
|----------|-------------|
| Week | Sales Week |
| Product_ID | Product Reference |
| Units_Sold | Quantity Sold |
| Revenue | Revenue Generated |
| Discount | Discount Applied |
| Promotion_Flag | Promotion Indicator |

### Inventory

| Column | Description |
|----------|-------------|
| Opening_Stock | Starting Inventory |
| Closing_Stock | Ending Inventory |
| Reorder_Point | Restocking Threshold |
| Inventory_Cost | Holding Cost |

---

## 🧠 Business Scenarios Modeled

The synthetic dataset includes realistic FMCG edge cases:

- Failed promotions
- Revenue decline despite higher volume
- Stockout events
- Overstocking situations
- Seasonal demand spikes
- Regional demand differences
- Promotion cannibalization
- Product launch effects
- Data quality anomalies

---

## 🤖 Why Text-to-SQL Instead of RAG?

### RAG

Pros:
- Excellent for documents
- Knowledge retrieval

Cons:
- Poor for aggregations
- Not optimized for structured analytics

### Text-to-SQL

Pros:
- Direct database querying
- Better numerical reasoning
- Faster analytical workflows
- Accurate aggregations

Since the problem is structured-data-centric, Text-to-SQL was selected as the primary architecture.

---

## 🛠 Tech Stack

### Frontend
- Next.js
- React
- Tailwind CSS
- Shadcn UI

### Backend
- FastAPI
- Python

### Database
- PostgreSQL

### AI Layer
- LangGraph
- Gemini / OpenAI Models
- Prompt Engineering

### Deployment
- Docker
- Vercel
- Render
- Supabase

---

## 📂 Project Structure

```bash
BevInsight-AI/
│
├── frontend/
│   ├── pages/
│   ├── components/
│   ├── dashboard/
│   └── services/
│
├── backend/
│   ├── agents/
│   │   ├── intent_agent.py
│   │   ├── sql_agent.py
│   │   ├── validation_agent.py
│   │   ├── insight_agent.py
│   │   └── summary_agent.py
│   │
│   ├── prompts/
│   ├── validators/
│   ├── database/
│   ├── api/
│   └── services/
│
├── data/
│   ├── products.csv
│   ├── stores.csv
│   ├── sales.csv
│   └── inventory.csv
│
├── notebooks/
│
├── docs/
│
├── tests/
│
├── docker/
│
├── requirements.txt
├── docker-compose.yml
└── README.md
```

---

## 📈 Example Queries

```text
Which promotion generated the highest revenue uplift?
```

```text
Compare sales performance between North and South regions.
```

```text
Which products experienced the highest stockout frequency?
```

```text
What was the impact of discounts on beverage sales?
```

```text
Which campaign delivered the highest ROI?
```

---

## ⚠ Major Challenge

### Problem

The AI generated SQL that was syntactically correct but occasionally incorrect from a business perspective.

Example:

Question:

```text
Which promotion generated the highest revenue uplift?
```

Generated SQL:

```sql
SELECT promotion_name,
SUM(revenue)
FROM sales
GROUP BY promotion_name;
```

Issue:

The query measured promotional revenue, not revenue uplift.

### Solution

- Introduced SQL Validation Agent
- Added business-rule validation
- Improved prompt engineering
- Created benchmark test cases

---

## 📚 Key Learnings

- Business correctness is more important than SQL correctness.
- AI systems require validation layers.
- Multi-agent architectures improve maintainability.
- Synthetic data should represent real business behavior.
- Explainability increases trust in AI-generated insights.

---

## 🚧 Future Improvements

### Phase 2

- Conversational memory
- Clarification agent
- Better query planning
- Enhanced SQL validation

### Phase 3

- Real-time analytics
- Forecasting models
- Demand prediction
- Inventory optimization
- Role-based dashboards
- Multi-language support

---

## 📊 Business Impact

BevInsight AI enables:

- Faster business decision making
- Reduced analyst dependency
- Self-service analytics
- Better promotion planning
- Improved inventory visibility
- Executive-ready reporting

---

## 👩‍💻 Author

**Varshini Reddy**

AI Engineering Assessment Project

Focused on building reliable, explainable, and business-aware AI analytics systems for FMCG organizations.

---

## ⭐ Future Vision

Transform BevInsight AI into a complete Decision Intelligence Platform capable of combining:

- Descriptive Analytics
- Diagnostic Analytics
- Predictive Analytics
- Prescriptive Analytics

through a single conversational AI interface.
