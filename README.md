# 🤝 CareCircle — Elderly Assistance Platform

**A Helping Hand, Just Around the Corner.**

**CareCircle** is a responsive, accessibility-first web application that connects elderly individuals (and their family caregivers) with trusted local volunteers for everyday needs like grocery shopping, hospital visits, medication pickups, and companionship.

Designed specifically with seniors in mind, the platform prioritizes large, readable typography, high contrast, generous touch targets, and distraction-free step-by-step workflows.

---

## ✨ Key Features

### ♿ Accessibility-First Design
- **Text Size Toggle:** Switch seamlessly between *Normal*, *Large*, and *Extra Large* text sizes from the header.
- **High Contrast Mode:** WCAG AA/AAA-compliant high-contrast theme for improved readability.
- **Senior-Friendly UI:** Minimum 48px touch targets, clear iconography, calm color palette, and jargon-free copy.

### 👵 Senior & Family Experience
- **Guided Request Wizard:** Step-by-step flow to post a need (Grocery Shopping, Hospital/Clinic Visits, Pharmacy Pickup, Companionship, or Tech/Bill Help).
- **Senior Dashboard:** View active requests, matched volunteer profiles (with verification badges & ratings), and completed visit history.
- **Family Updates:** Optional family member contact field to keep loved ones informed.
- **Safety / SOS Button:** Quick-access *"Need Urgent Help?"* button displaying emergency information and notifying the listed family contact.

### 🙋 Volunteer Experience
- **Onboarding & Verification:** Profile setup with availability, services offered, neighborhood radius, and verification status badge.
- **Browse Open Requests:** Filter nearby requests by category, date, and distance.
- **Task Management:** Accept requests and track progress with simple status updates (*Accepted → On the Way → Completed*).

### 💬 Communication & Demo Mode
- **Simulated In-App Chat:** Simple, readable messaging drawer between seniors and volunteers with one-tap quick replies (*"I'm on my way!"*, *"Arrived outside"*, *"Thank you!"*).
- **Instant Demo Switching:** Pre-populated sample data stored in `localStorage` with quick role switching between **Senior/Family** and **Volunteer** views—no backend required to explore.

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State & Persistence:** React State + `localStorage` (mock backend for rapid prototyping)

---

## 🚀 Getting Started

### Application Flow

See the [CareCircle application flow chart](./CARECIRCLE_FLOWCHART.md) for the complete senior, volunteer, chat, SOS, and request-status flow.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/carecircle.git

# Navigate into the project directory
cd carecircle

# Install dependencies
npm install

# Start the development server
npm run dev