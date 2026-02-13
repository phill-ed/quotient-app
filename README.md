# Quotient App - Multi-Intelligence Assessment Platform

Comprehensive assessment platform for measuring Intelligence (IQ), Emotional (EQ), Spiritual (SQ), Adversity (AQ), and Social (SQ) quotients.

## Features

### 📊 Five Quotient Assessments
- **Intelligence (IQ)**: Verbal, Logical, Mathematical, Spatial reasoning
- **Emotional (EQ)**: Self-awareness, Regulation, Motivation, Empathy, Social Skills
- **Spiritual (SQ)**: Meaning, Purpose, Values, Mindfulness, Existential reasoning
- **Adversity (AQ)**: Control, Ownership, Reach, Endurance
- **Social (SQ)**: Awareness, Communication, Empathy, Relationships, Conflict Resolution

### ⏱️ Configurable Timers
- Admin dashboard for timer settings
- Per-quotient time limits
- Auto-submit option
- Warning notifications

### 📸 Image Support
- Text questions
- Image questions
- Combination of text and image

### 📈 Detailed Analytics
- Dimension breakdowns
- Strengths identification
- Areas for improvement
- Personalized recommendations

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── landing/          # Landing page
│   ├── registration/      # Registration page
│   ├── assessment/[type]/ # Assessment pages
│   └── results/[type]/    # Results pages
├── components/           # Reusable components
├── data/                 # Question banks
├── hooks/                # Custom hooks
└── types/               # TypeScript types
```

## Assessment Flow

1. **Landing Page** → General information about the app
2. **Registration** → Name, email, birthdate, select quotients
3. **Assessment** → Timed test with questions (one quotient at a time)
4. **Results** → Score, dimension breakdown, recommendations

## Scoring

- **IQ**: Percentage correct (0-100%)
- **EQ/SQ/AQ/Social**: Weighted scale (0-100%) based on responses

## License

MIT
