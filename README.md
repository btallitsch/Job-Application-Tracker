# 🔍 JobLens — Job Application Tracker

A modern, feature-rich job application tracker built with React. Track every stage of your job search with a beautiful kanban board, calendar view, notes, reminders, and analytics.

![JobLens Screenshot](https://via.placeholder.com/800x450?text=JobLens+Job+Tracker)

## ✨ Features

- **Kanban Board** — Drag applications across stages: Wishlist → Applied → Interview → Offer → Rejected
- **List View** — Sortable, filterable table of all applications
- **Application Detail** — Full detail panel with tabbed notes, reminders, and timeline
- **Calendar View** — Visual calendar showing applied dates and upcoming reminders
- **Analytics Dashboard** — Charts for stage distribution, weekly activity, sources, and conversion funnel
- **Reminders** — Set and track follow-up deadlines per application
- **Notes** — Add free-text notes to each application
- **Timeline** — Auto-generated timeline as applications move through stages
- **Search & Filter** — Filter by stage, priority, and keyword search
- **Persistent Storage** — All data saved to localStorage (no backend needed)

## 🛠 Tech Stack

- **React 18** — Component-based UI
- **Recharts** — Charts and visualizations
- **Lucide React** — Icon library
- **Vite** — Lightning-fast dev server and bundler
- **CSS Custom Properties** — Theming and design tokens
- **localStorage** — Client-side persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── Header.jsx            # Top bar with search
│   ├── Dashboard.jsx         # Main dashboard view
│   ├── ApplicationsPage.jsx  # Kanban & list view
│   ├── ApplicationDetail.jsx # Detail modal (notes, reminders, timeline)
│   ├── AddApplicationModal.jsx # Add/edit application form
│   ├── CalendarPage.jsx      # Calendar view
│   └── StatsPage.jsx         # Analytics & charts
├── hooks/
│   └── useApplications.js    # All application state management
├── utils/
│   └── helpers.js            # Formatting, stats computation
├── data/
│   └── mockData.js           # Sample data & constants
├── styles/
│   └── index.css             # Global styles & design tokens
├── App.jsx                   # Root component & routing
└── main.jsx                  # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/job-tracker.git
cd job-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📊 Application Stages

| Stage | Description |
|-------|-------------|
| 🔖 Wishlist | Jobs you want to apply to |
| 📤 Applied | Applications submitted |
| 🎤 Interview | In the interview process |
| 🎉 Offer | Received an offer |
| ❌ Rejected | Application rejected |

## 🎨 Design

- **Dark theme** with deep navy/charcoal palette
- **Syne** font family for headings (geometric, modern)
- **DM Sans** for body text (readable, clean)
- Smooth animations and micro-interactions
- Fully responsive layout

## 📝 License

MIT License — feel free to use and modify.

---

Built with ❤️ using React + Vite
