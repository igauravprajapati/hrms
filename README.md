# HRMS Platform

A full-stack HRMS starter for SYSDALDYN Consultancy Pvt. Ltd. built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## Features

- Role-based dashboards for Employee, Manager, Delivery Head, HR, and Admin
- Company signup, employee signup, JWT login, and 7-day free trial workflow
- SaaS subscription states for Trial, Pro, and Pro Max plans
- Attendance marking and attendance overview
- Leave application, status tracking, and approval/rejection workflow
- Employee onboarding, profile, skills, position, assets, payroll, and documents
- Attendance-based payroll preview with absent/half-day salary deductions
- Notifications for new joiners, birthdays, leave updates, assets, and payroll
- Email service hook for leave and onboarding notifications
- Responsive desktop and mobile UI

## Project Structure

```text
client/   React + Vite + Tailwind frontend
server/   Node.js + Express + MongoDB backend
```

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure the backend:

```bash
cp server/.env.example server/.env
```

Update `MONGODB_URI`, `JWT_SECRET`, and SMTP values if you want real emails.

3. Seed demo data after MongoDB is available:

```bash
npm run seed
```

4. Run both apps:

```bash
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:5001

## Demo Login

The frontend starts with signup/login. Company signup creates an admin workspace with a 7-day trial. The backend seed creates one demo company:

- Company: SYSDALDYN Consultancy Pvt. Ltd.
- Workspace slug: `systeldian-internal`

Seeded users:

- asis@systeldian.in
- manager@systeldian.in
- delivery@systeldian.in
- hr@systeldian.in
- admin@systeldian.in

Default seeded password: `Password@123`

## SaaS Flow

1. A company registers and receives a 7-day full-access trial.
2. The company admin/HR/manager can onboard employees, assign roles, manage attendance, approve leaves, upload documents, assign assets, and preview/process payroll.
3. Employees log in with their JWT-backed account and only see their own attendance, leaves, payroll, assets, and documents.
4. After trial expiry, protected HRMS actions return HTTP `402` until the company moves to a paid subscription.
