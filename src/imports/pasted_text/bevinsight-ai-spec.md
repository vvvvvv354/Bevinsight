# Build a Production-Ready AI FMCG Analytics Assistant

Create a full-stack production-ready SaaS application called:

# BevInsight AI

An AI-powered FMCG Beverage Analytics Assistant that allows business users to ask natural language questions about sales, promotions, inventory, regional performance, and campaign effectiveness.

The application should be enterprise-grade and deployable.

---

# Project Goal

Business users currently depend on analysts to generate reports.

The system should allow users to ask questions like:

* Which promotion performed best this quarter?
* Which region generated the highest revenue?
* Which products are at risk of stockout?
* Compare sales between North and South regions.
* Which campaign produced the highest revenue uplift?
* Show inventory movement trends.

The system should automatically generate insights from structured FMCG datasets.

---

# User Roles

## Business User

Permissions:

* Ask questions
* View dashboards
* View reports
* Download reports
* Save conversations

---

## Analyst

Permissions:

* Everything Business User can do
* Create custom dashboards
* Upload datasets
* Monitor AI-generated SQL

---

## Admin

Permissions:

* User Management
* Dataset Management
* System Monitoring
* Prompt Management
* Agent Configuration

---

# Core Modules

## Module 1: Authentication

Pages:

### Login

Fields:

* Email
* Password

Options:

* Forgot Password
* Remember Me

---

### Register

Fields:

* Name
* Email
* Password
* Organization

---

### Reset Password

---

### User Profile

Fields:

* Name
* Email
* Role
* Organization

---

# Module 2: AI Chat Analytics

Main feature of the platform.

Layout:

Left Sidebar:

* Dashboard
* AI Chat
* Reports
* Datasets
* Insights
* Settings

Center:

Chat interface similar to ChatGPT.

Input:

"Which promotion generated highest revenue uplift?"

Output:

AI-generated answer with:

* Executive Summary
* Key Metrics
* Business Insights
* Recommendations

Display:

* Generated SQL
* SQL Explanation
* Charts
* Tables

Actions:

* Export PDF
* Export CSV
* Save Conversation

---

# Module 3: Analytics Dashboard

Executive dashboard.

Widgets:

Revenue KPI

* Total Revenue
* Revenue Growth %

Sales KPI

* Units Sold
* Average Order Value

Promotion KPI

* Active Promotions
* Promotion Success Rate

Inventory KPI

* Stockout Risk
* Inventory Turnover

Regional KPI

* Best Region
* Worst Region

Charts:

* Revenue Trend
* Sales Trend
* Promotion Performance
* Inventory Trend
* Category Performance
* Regional Comparison

Filters:

* Date Range
* Product Category
* Region
* Promotion Type

---

# Module 4: Dataset Management

Purpose:

Manage FMCG datasets.

Pages:

### Dataset Upload

Upload:

* CSV
* XLSX

Supported Datasets:

* Product Master
* Store Master
* Sales & Promotions
* Inventory

Features:

* Data Validation
* Schema Detection
* Error Reporting

---

### Dataset Preview

Display:

* Rows
* Columns
* Statistics

Features:

* Search
* Filter
* Sort

---

### Data Quality Dashboard

Metrics:

* Missing Values
* Duplicate Rows
* Invalid Records
* Data Completeness

---

# Module 5: Reports Center

Create downloadable reports.

Types:

* Sales Report
* Promotion Report
* Inventory Report
* Regional Report

Actions:

* Generate
* Schedule
* Download PDF
* Download Excel

---

# Module 6: Insights Hub

AI-generated business insights.

Cards:

Revenue Opportunities

Inventory Risks

Promotion Effectiveness

Regional Growth Opportunities

Trending Products

Declining Products

Each card contains:

* Insight
* Impact
* Recommendation

---

# Module 7: Agent Monitoring

Purpose:

Monitor AI agents.

Agents:

1. Intent Agent
2. SQL Agent
3. Validation Agent
4. Insight Agent
5. Summary Agent

For each agent display:

* Status
* Execution Time
* Success Rate
* Logs

---

# Module 8: SQL Query Center

Purpose:

Transparency.

Display:

User Question

Generated SQL

Execution Time

Rows Returned

Validation Status

Features:

* Copy SQL
* Run Again
* View Explanation

---

# Module 9: Admin Panel

User Management

Features:

* Add User
* Remove User
* Assign Role

Dataset Management

Prompt Management

Agent Configuration

Audit Logs

System Health Monitoring

---

# AI Architecture

Implement multi-agent architecture.

Agent 1

Intent Detection Agent

Responsibilities:

* Identify user intent
* Classify query

---

Agent 2

Text-to-SQL Agent

Responsibilities:

* Generate SQL

---

Agent 3

SQL Validation Agent

Responsibilities:

* Verify business logic
* Prevent invalid queries

---

Agent 4

Insight Agent

Responsibilities:

* Generate business insights

---

Agent 5

Executive Summary Agent

Responsibilities:

* Generate concise summaries

---

# Database Schema

Product Master

* Product ID
* Product Name
* Brand
* Category
* Price

Store Master

* Store ID
* Region
* City
* Store Format

Sales

* Date
* Product ID
* Store ID
* Units Sold
* Revenue
* Promotion Type
* Discount %

Inventory

* Opening Stock
* Received Stock
* Closing Stock
* Stockout Flag

---

# Edge Cases To Support

Promotion Failure

Revenue Decline Despite Higher Sales

Inventory Stockout

Inventory Overstock

Seasonal Demand Spike

Regional Demand Variation

Promotion Cannibalization

New Product Launch

Data Quality Anomalies

Revenue Outliers

Missing Data

Duplicate Records

---

# Deployment Requirements

Frontend

Next.js 15
TypeScript
TailwindCSS
Shadcn UI

Backend

FastAPI

Database

PostgreSQL

AI Layer

LangGraph

LLM

Gemini 2.5 Pro or GPT-5

Authentication

JWT

Storage

Supabase

Deployment

Frontend → Vercel

Backend → Render

Database → Supabase PostgreSQL

Monitoring

LangSmith

---

# UI Requirements

Modern SaaS Design

Style:

* Enterprise Analytics
* Clean
* Minimal
* Professional

Use:

* KPI Cards
* Interactive Charts
* Data Tables
* AI Chat Layout

Fully Responsive

Desktop
Tablet
Mobile

Accessibility compliant

---

# Deliverables

Generate:

1. Complete Figma Design
2. Design System
3. Component Library
4. User Flows
5. Database Architecture Diagram
6. AI Agent Architecture Diagram
7. API Architecture Diagram
8. Production Frontend
9. Production Backend
10. Docker Configuration
11. Deployment Configuration
12. CI/CD Pipeline
13. Environment Variables
14. README Documentation
15. Testing Framework
16. Production Deployment Guide

Build the entire application end-to-end with all pages connected, all user journeys functional, and ready for deployment.
