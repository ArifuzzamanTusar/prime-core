# Feature Specifications — PrimeCore

## 1. Live Ledger Specification (`LiveLedger.tsx`)
- **Purpose**: Displays real-time composite billing metrics across PrimeCore's trailing 90-day book of business.
- **Metrics Displayed**:
  - Clean Claim Rate: `96.8%` (+14.2% vs industry avg)
  - Days in A/R: `28 days` (-22 days faster turnaround)
  - Net Collection Rate: `98.2%` (Top 1% Tier)
- **Visual Requirements**: Dark terminal aesthetic, live pulse indicator, animated counter ticker on initial mount.

## 2. Revenue Calculator Specification (`RevenueCalculator.tsx`)
- **Purpose**: Interactive financial audit slider tool for practice leaders.
- **Inputs**:
  - Monthly Billing Volume ($20,000 – $1,000,000+)
  - Current Net Collection Rate (70% – 95%)
- **Calculations**: Realized annual revenue gain comparing current practice rate against PrimeCore's 98.2% benchmark.

## 3. Theme Toggle Specification (`ThemeToggle.tsx`)
- **Purpose**: Toggle between Light and Dark mode.
- **Behavior**: Smooth 360° icon rotation with scale spring animation using Framer Motion and `next-themes`.
- **Persistence**: Persists user choice in `localStorage`.
