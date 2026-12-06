# Expense Tracker

A responsive expense tracking application built with React and Tailwind CSS to manage income and expenses, monitor transactions, and track your remaining balance.

## Live Demo

**[View Live Expense Tracker](https://expense-tracker-alpha-eosin.vercel.app/)**

## Features

- **Dashboard Overview:** View total income, total expenses, remaining balance, and total transactions.
- **Add Transactions:** Add income and expense entries with title, amount, category, and date.
- **Transaction History:** View all recorded transactions.
- **Delete Transactions:** Delete individual transactions.
- **Clear All:** Remove all transactions at once.
- **Form Validation:** Prevent empty fields and invalid transaction amounts.
- **Persistent Storage:** Automatically save transactions using browser localStorage.
- **Currency Formatting:** Display amounts in Indian Rupees (INR).
- **Responsive Design:** Adapt the interface to different screen sizes.

## Tech Stack

- React
- JavaScript
- Tailwind CSS
- Vite
- HTML5
- Browser localStorage
- Intl.NumberFormat API

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mayukhbuilds/expense-tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd expense-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Build for Production

```bash
npm run build
```

## Project Structure

```text
expense-tracker/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Header.jsx
│   │   ├── TransactionForm.jsx
│   │   └── TransactionList.jsx
│   ├── utils/
│   │   └── currencyFormatter.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Data Persistence

Transaction data is stored in the browser's localStorage, allowing the application to retain transactions after a page refresh on the same browser.

## Author

**Mayukh Rajbanshi**

- GitHub: [@mayukhbuilds](https://github.com/mayukhbuilds)
- Project Repository: [Expense Tracker](https://github.com/mayukhbuilds/expense-tracker)
- Live Demo: [Expense Tracker](https://expense-tracker-alpha-eosin.vercel.app/)

---

Built as a practical React project to strengthen frontend development skills.