# CMNHousing Builder Hub

COMPLETE BUILDER DASHBOARD designed specifically for CMNHousing.
This dashboard is for real estate builders & developers to manage projects, listings, leads, ads, and performance — without any admin-level power.

4
🏗️ CMNHousing – Builder Dashboard

(Projects, Sales & Visibility Control)

🎯 Builder Role – Scope & Limits
✅ Builder CAN

Create & manage projects

Add / edit property units

View and respond to leads

Participate in Smart Bargain

Buy & manage ads / promotions

View sales & performance analytics

❌ Builder CANNOT

Approve listings (admin only)

Edit platform rules or AI pricing

View other builders’ data

Access user personal data beyond leads

Modify payments or commissions

🧱 Dashboard Layout (Builder-Friendly)
┌──────────────────────────────────────┐
│ Top Bar (Project | Leads | Alerts)   │
├───────────────┬──────────────────────┤
│ Builder Menu  │ Builder Dashboard    │
└───────────────┴──────────────────────┘

📊 1️⃣ Builder Overview (Landing Page)
KPI Cards

🏢 Active Projects

🏘️ Total Units Listed

📞 New Leads (Today)

🤝 Active Bargain Deals

✅ Units Sold

📣 Ads Running

Live Widgets

Latest lead inquiries

Hot units (high demand)

Bargains awaiting response

Project approval status

🏢 2️⃣ Project & Inventory Management
Project Controls

Add / edit projects

Upload RERA details

Manage towers, floors & units

Upload brochures, floor plans, videos

Set availability status (Available / Hold / Sold)

🚫 Changes go live only after admin approval

🏘️ 3️⃣ Property Listings (Units)
Unit Table
Unit ID | Type | Size | Price | Status | Leads | Action

Actions

Edit unit details

Pause / resume unit

View unit analytics

Submit unit for approval

📞 4️⃣ Lead Management (CRM – Builder Side)
Features

Lead inbox (project-wise)

Buyer contact (masked until unlock)

Call / WhatsApp / email log

Lead status (New / Contacted / Site Visit / Closed)

Notes & reminders

📌 No lead reassignment

🤝 5️⃣ Smart Bargain & Negotiation
Bargain Panel
Deal ID | Unit | Buyer Offer | Your Counter | Status | Action

Actions

Accept / reject buyer offer

Send counter-offer

View bargain history

Auto-close when accepted

🚫 Cannot force-close or bypass rules

📣 6️⃣ Ads & Promotions Dashboard
Modules

Buy featured slots

Manage ad creatives

Campaign duration & budget

Impression & CTR tracking

Renewal reminders

📈 7️⃣ Analytics & Performance Reports
Reports

Project-wise lead flow

Unit conversion rate

City-wise demand

Bargain success rate

ROI on ads

📥 Export: CSV / PDF

📄 8️⃣ Documents & Compliance
Modules

RERA certificates

Approval letters

Legal documents (read-only)

Agreement status (sent / signed)

🔔 9️⃣ Notifications & Alerts

New lead received

Bargain response pending

Unit approved / rejected

Ad campaign expiry

Document expiry

🛡️ 🔟 Security & Access (Builder)

Builder-only data isolation

Masked buyer details

Action audit logs

2FA optional (recommended)

IP & device tracking

🎨 UI & UX Guidelines (Builders)

Simple & visual UI

Card-based project view

Clear unit availability colors

Mobile-friendly (site teams)

Quick actions (Respond / Edit / Promote)

🧑‍💻 Recommended Tech Stack

Frontend: React + Tailwind

Backend: Node / NestJS

DB: PostgreSQL

CRM Sync: Zoho / HubSpot

Auth: JWT + RBAC

Infra: AWS

🧭 Builder vs Admin (Quick Comparison)
Area	Builder	Business Admin	Super Admin
Projects & Units	✅	View/Approve	✅
Leads	✅ (Own)	View All	✅
Ads	✅	Approve	✅
Payments	Pay Only	View	✅
Overrides	❌	❌	✅

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1e640040-0f81-4a5a-b212-be56ce89c492).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
