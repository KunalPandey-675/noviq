# Noviq

**AI-Powered Customer Support Platform with RAG Capabilities**

Noviq is a modern, multi-tenant SaaS platform that enables organizations to deploy intelligent chatbot widgets on their websites. Using Retrieval-Augmented Generation (RAG), the AI assistant answers customer questions by searching through your uploaded knowledge base documents, ensuring accurate and contextual responses.

---

## ✨ Features

### For Businesses
- 🏢 **Multi-Tenant Architecture** - Secure organization-based separation with Clerk authentication
- 🎨 **Customizable Widget** - Brand your chatbot with custom greetings, suggestions, and styling
- 📄 **Knowledge Base Management** - Upload PDFs, images, HTML, and text files for AI training
- 💬 **Conversation Management** - Monitor, escalate, and resolve customer conversations from a central dashboard
- 🎙️ **Voice Assistant Integration** - Optional voice support via Vapi for phone-based customer service
- 📊 **Real-Time Updates** - Live conversation monitoring with instant message synchronization
- 🔌 **Easy Embedding** - Single JavaScript snippet to add the widget to any website
- 💳 **Subscription Management** - Built-in billing and plan management

### For Developers
- 🤖 **Advanced RAG Implementation** - Vector embeddings, semantic search, and context-aware responses
- ⚡ **Serverless Backend** - Convex-powered real-time database and serverless functions
- 🧠 **AI Agent Framework** - Intelligent support agent with tool calling (search, escalate, resolve)
- 🔄 **Real-Time Sync** - Convex subscriptions for instant UI updates
- 📦 **Monorepo Architecture** - Turborepo + pnpm for efficient development
- 🎯 **Type-Safe** - Full TypeScript coverage across frontend and backend
- 🎨 **Modern UI** - React 19, Next.js 16, Tailwind CSS 4, shadcn/ui components
- 🔐 **Enterprise Security** - AES-256-GCM encryption for secrets, secure session management

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Frontend Applications"
        WEB[Web Dashboard<br/>Next.js - Port 3000]
        WIDGET[Widget App<br/>Next.js - Port 3001]
        EMBED[Embed Script<br/>Vite - Port 3002]
    end

    subgraph "Shared Packages"
        BACKEND[Backend Package<br/>Convex Functions + Schema]
        UI[UI Components<br/>shadcn/ui + Custom]
        MATH[Math Utilities]
        CONFIG[Shared Config<br/>ESLint + TypeScript]
    end

    subgraph "External Services"
        CLERK[Clerk<br/>Authentication]
        CONVEX[Convex<br/>Database + Serverless]
        GEMINI[Google Gemini<br/>LLM for RAG]
        VAPI[Vapi<br/>Voice Assistant]
    end

    subgraph "AI Pipeline"
        UPLOAD[Document Upload] --> EXTRACT[Text Extraction<br/>PDF + Image OCR]
        EXTRACT --> EMBED[Vector Embeddings]
        EMBED --> STORE[Vector Storage]
        STORE --> SEARCH[Semantic Search]
        SEARCH --> AGENT[AI Support Agent]
        AGENT --> RESPONSE[Contextual Response]
    end

    WEB --> BACKEND
    WIDGET --> BACKEND
    EMBED -.->|iframe| WIDGET
    
    WEB --> UI
    WIDGET --> UI
    
    BACKEND --> CONVEX
    BACKEND --> GEMINI
    
    WEB --> CLERK
    WIDGET --> VAPI
    
    BACKEND -.->|RAG Pipeline| UPLOAD
```

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 16.2.6** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **shadcn/ui** - Component library
- **Jotai 2.20.1** - State management
- **Vite 8.1.5** - Build tool for embed script

### Backend
- **Convex 1.42.1** - Real-time database and serverless functions
- **Clerk 7.5.12 / 3.11.1** - Authentication and organization management
- **Convex Helpers** - Database utilities and patterns

### AI & Machine Learning
- **Google Gemini** (gemini-3-flash-preview) - Large language model
- **AI SDK 6.0.35** - Vercel AI SDK for LLM integration
- **Convex Agent 0.6.4** - Agent framework with tool calling
- **Convex RAG 0.7.5** - Vector embeddings and semantic search
- **Zod 4.4.3** - Schema validation

### Build & Development
- **Turborepo 2.9.18** - Monorepo build system
- **pnpm 10.33.4** - Package manager
- **ESLint 9** - Linting
- **Prettier 3.8.3** - Code formatting

### Integrations
- **Vapi AI** - Voice assistant integration
- **Svix** - Webhook management
- **Dicebear** - Avatar generation

---

## 📁 Project Structure

```
noviq/
├── apps/
│   ├── web/              # Main dashboard application (Next.js)
│   │   ├── app/          # App router pages
│   │   │   ├── (auth)/   # Authentication routes (Clerk)
│   │   │   └── (dashboard)/ # Dashboard routes
│   │   └── modules/      # Feature modules
│   │
│   ├── widget/           # Embeddable chat widget (Next.js)
│   │   ├── app/          # Widget pages
│   │   └── modules/      # Widget-specific modules
│   │
│   └── embed/            # Lightweight embed script (Vite)
│       ├── embed.ts      # Main embed logic
│       └── config.ts     # Configuration
│
├── packages/
│   ├── backend/          # Convex backend
│   │   ├── convex/       # Serverless functions and schema
│   │   │   ├── private/  # Authenticated functions
│   │   │   ├── public/   # Public functions
│   │   │   ├── system/   # AI agents and tools
│   │   │   │   ├── ai/   # RAG implementation
│   │   │   │   │   ├── agents/ # Support agent
│   │   │   │   │   ├── tools/  # AI tools (search, escalate, resolve)
│   │   │   │   │   └── rag.ts  # Vector search
│   │   │   └── schema.ts # Database schema
│   │   └── lib/          # Shared utilities
│   │
│   ├── ui/               # Shared UI components
│   │   └── src/
│   │       ├── components/ # Reusable React components
│   │       ├── hooks/      # Custom React hooks
│   │       └── lib/        # Utilities
│   │
│   ├── math/             # Math utilities
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
│
├── turbo.json            # Turborepo configuration
├── pnpm-workspace.yaml   # Workspace definition
└── package.json          # Root package configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 20
- **pnpm** 10.33.4 or higher
- **Convex account** (for backend)
- **Clerk account** (for authentication)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd noviq

# Install dependencies
pnpm install
```

### Development

```bash
# Run all applications in development mode
pnpm dev

# Applications will be available at:
# - Web Dashboard: http://localhost:3000
# - Widget: http://localhost:3001
# - Embed Script: http://localhost:3002
```

### Environment Setup

Each application requires environment variables for Convex and Clerk integration. Refer to the documentation for detailed setup instructions:
- Convex deployment and configuration
- Clerk application setup
- API keys and secrets configuration

---

## 🧠 How RAG Works

Noviq implements a sophisticated Retrieval-Augmented Generation pipeline:

### 1. Document Processing
- Organizations upload knowledge base files (PDF, images, HTML, text)
- **Text Extraction**: AI-powered extraction using Google Gemini for PDFs and images
- **Chunking**: Documents are split into semantic chunks for optimal retrieval

### 2. Embedding Generation
- Text chunks are converted to vector embeddings
- Stored in Convex's vector database with metadata
- Enables semantic search beyond keyword matching

### 3. Query Processing
When a customer asks a question:
1. **User Query** → Converted to vector embedding
2. **Semantic Search** → Find most relevant document chunks using cosine similarity
3. **Context Retrieval** → Top matching chunks retrieved with scores
4. **LLM Generation** → Google Gemini generates response using retrieved context
5. **Response** → Contextually accurate answer delivered to user

### 4. AI Agent Framework
The support agent uses tool calling for intelligent workflows:
- **`searchTool`** - Searches knowledge base for relevant information
- **`escalateConversationTool`** - Connects customer to human support
- **`resolveConversationTool`** - Marks conversation as complete

### 5. Conversation Management
- Real-time message synchronization via Convex subscriptions
- Conversation status tracking (unresolved, escalated, resolved)
- Operator message enhancement for professional communication

---

## 📱 Applications

### Web Dashboard (`apps/web`)
The primary interface for organization administrators and support operators.

**Key Features:**
- Organization and user management (Clerk integration)
- File upload and knowledge base management
- Conversation monitoring and inbox
- Real-time message thread viewing
- Widget customization (greetings, suggestions, voice settings)
- Integration management (Vapi voice assistant)
- Subscription and billing management

**Tech:** Next.js 16 with App Router, React 19, Tailwind CSS 4, shadcn/ui

### Widget (`apps/widget`)
The embeddable chat interface that end-users interact with on websites.

**Key Features:**
- Contact information capture (name, email)
- Real-time chat with AI assistant
- Voice assistant mode (Vapi integration)
- Conversation history (inbox)
- Contact support phone display
- Session management with browser metadata tracking
- Responsive design for mobile and desktop

**Tech:** Next.js 16, Jotai state management, Convex real-time subscriptions

### Embed Script (`apps/embed`)
Lightweight JavaScript loader for easy widget integration.

**Key Features:**
- Single-line integration: `<script src="..." data-organization-id="..."></script>`
- Configurable positioning (bottom-right/bottom-left)
- Floating action button with smooth animations
- iframe-based widget loading for security isolation
- PostMessage API for cross-origin communication
- Zero dependencies on host website

**Tech:** Vanilla TypeScript, Vite build system

---

## 📦 Key Packages

### `@workspace/backend`
Convex backend package containing:
- Database schema definitions
- Serverless functions (queries, mutations, actions)
- AI agent implementation
- RAG pipeline logic
- Authentication utilities
- Secret management (AES-256-GCM encryption)

### `@workspace/ui`
Shared component library with:
- shadcn/ui components (button, input, dialog, etc.)
- Custom AI-specific components (message bubbles, chat interface)
- Theme provider (dark/light mode)
- Utility functions and hooks
- Global styles

### `@workspace/math`
Utility package for mathematical operations.

### `@workspace/eslint-config` & `@workspace/typescript-config`
Shared linting and TypeScript configurations for consistency across the monorepo.

---

## 🔧 Development Commands

```bash
# Development
pnpm dev              # Run all apps in development mode
pnpm dev --filter web # Run specific app

# Building
pnpm build            # Build all apps
pnpm build --filter widget # Build specific app

# Code Quality
pnpm lint             # Lint all packages
pnpm format           # Format code with Prettier
pnpm typecheck        # TypeScript type checking

# Backend (Convex)
cd packages/backend
pnpm dev              # Start Convex development server
pnpm setup            # Initialize Convex project
```

**Note:** Turborepo handles parallel execution and intelligent caching for optimal build performance.

---

## 🔐 Security Features

- **Authentication**: Clerk-powered user and organization authentication
- **Secret Encryption**: AES-256-GCM encryption for sensitive data (API keys, tokens)
- **Session Management**: Secure contact session tokens with expiration
- **Organization Isolation**: Multi-tenant data separation at database level
- **iframe Isolation**: Widget runs in sandboxed iframe for host site security
- **Input Validation**: Zod schema validation on all API boundaries

---

## 🌐 Deployment

The monorepo structure supports independent deployment:
- **Web Dashboard**: Deploy to Vercel, Netlify, or any Next.js-compatible host
- **Widget**: Deploy separately for independent scaling
- **Embed Script**: Deploy to CDN for fast global distribution
- **Backend**: Convex handles serverless deployment automatically

---

## 📄 Monorepo Management

This project uses **Turborepo** for build orchestration and **pnpm workspaces** for package management:
- Shared dependencies are hoisted to the root
- Each app/package can have its own dependencies
- Turborepo provides intelligent caching and parallel execution
- Task dependencies are automatically resolved (e.g., build backend before web)

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes with appropriate tests
4. Run `pnpm lint` and `pnpm typecheck`
5. Submit a pull request

---

## 📝 License

[Specify your license here]

---

## 🙏 Acknowledgments

Built with modern open-source technologies:
- [Next.js](https://nextjs.org/) - React framework
- [Convex](https://convex.dev/) - Backend platform
- [Clerk](https://clerk.com/) - Authentication
- [Google Gemini](https://deepmind.google/technologies/gemini/) - AI model
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Turborepo](https://turbo.build/) - Monorepo tooling

---

**Noviq** - Intelligent Customer Support, Powered by AI
