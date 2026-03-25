# WesCafe ☕

A modern, retro-styled single-page website for "WesCafe", designed to capture the essence of traditional coffee flavors with a digital twist.

This project was built for the coffee shop's marketing and ad campaigns, featuring an AI-powered barista to guide customers through the menu.

## 🌟 Features

*   **AI Barista Concierge**: An interactive chat interface powered by **Google Gemini API** (`gemini-3-flash-preview`). The "AI Barista" persona helps customers choose drinks based on their mood and energy level.
*   **Retro Diner Aesthetic**: A clean navy blue, white, and black color palette inspired by classic diners and coffee culture.
*   **Dynamic Menu**: A responsive grid layout showcasing the signature coffee drinks.
*   **Responsive Design**: Fully optimized for mobile and desktop devices using **Tailwind CSS**.

## 🛠️ Tech Stack

*   **Framework**: React 19
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **AI/LLM**: Google Gemini API (@google/genai)
*   **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites

To fully utilize the "AI Barista" chat feature, a valid Google Gemini API Key is required.

### Environment Setup

The application connects to the Google Gemini API using the environment variable:

`process.env.API_KEY`

### File Structure

*   `components/`: UI components (Hero, Menu, AIConcierge, etc.)
*   `services/`: Integration with Google Gemini API (`geminiService.ts`).
*   `index.html`: Entry point with import maps for React and Tailwind config.

## 🎨 Design Concept

*   **Theme**: Retro Coffee Shop / Diner
*   **Colors**: Navy Blue (`#001f3f`), White, Black.
*   **Fonts**: 'Cinzel' (Headers), 'Jost' (Body).

## 🤖 AI Persona: The AI Barista

The AI is prompted to act as a warm, knowledgeable coffee master. It uses metaphors related to brewing and roasting to recommend specific items from the menu (The Espresso, The Latte, etc.).

---

*Managed by the WesCafe Social Media Team*
