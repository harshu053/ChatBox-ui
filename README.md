# ChatGPT Clone

A modern ChatGPT-like interface built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern UI matching ChatGPT's design
- 💬 Real-time chat interface
- 📱 Responsive design
- 🔄 Reusable component architecture
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js app directory
├── components/          # Reusable components
│   ├── ui/             # Basic UI components
│   ├── layout/         # Layout components
│   └── chat/           # Chat-specific components
├── types/              # TypeScript type definitions
└── globals.css         # Global styles
```

## Components

### UI Components
- `Button` - Reusable button component with variants
- `Input` - Text input component
- `TextArea` - Multi-line text input

### Layout Components
- `Sidebar` - Navigation sidebar with chat history
- `ChatHeader` - Top header with chat title and actions

### Chat Components
- `ChatInterface` - Main chat container
- `ChatMessages` - Message list container
- `MessageBubble` - Individual message component
- `ChatInput` - Message input with send functionality

## Customization

The UI uses custom Tailwind colors defined in `tailwind.config.js`:
- `chat-bg` - Main background color
- `sidebar-bg` - Sidebar background
- `message-bg` - Message bubble background
- `input-bg` - Input field background
- `text-primary` - Primary text color
- `text-secondary` - Secondary text color
- `border-color` - Border color
- `hover-bg` - Hover state background

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (icons)