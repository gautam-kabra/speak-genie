# 🧞‍♂️ Speak Genie — Learning App

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Speak Genie** is an interactive educational frontend built with the modern web stack. It features audio storytelling, AI-assisted practice modules, and dynamic quizzing interfaces designed to enhance learning engagement.

---

## 🚀 Quick Start

Follow these steps to get the project running locally.

**Prerequisites:** Node.js (v18+) and npm.

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Run Development Server
Start the Vite server (Default: \`http://localhost:3000\`).
\`\`\`bash
npm run dev
\`\`\`

### 3. Build for Production
Generate static assets for deployment.
\`\`\`bash
npm run build
\`\`\`

### 4. Preview Build
Test the production build locally.
\`\`\`bash
npm run preview
\`\`\`

---

## 📱 Features & Architecture

The application is structured around three core screens:

| Screen | Description |
| :--- | :--- |
| **🏠 Home Screen** | The central hub featuring categories, audio story cards, and sections for Human vs. AI practice. |
| **🎧 Audio Player** | A dedicated interface for listening to stories with controls to navigate directly to quizzes. |
| **📝 Quiz Screen** | An interactive stub allowing users to select topics and difficulty levels to generate quizzes. |

### Key File Structure
* \`App.tsx\`: Root component handling simple navigation via the \`Screen\` enum.
* \`components/\`: Contains the core UI logic (\`HomeScreen.tsx\`, \`AudioPlayerScreen.tsx\`, \`QuizScreen.tsx\`).
* \`assets/\`: Stores media assets (story covers, practice mode illustrations).
* \`vite.config.ts\`: Configuration for Vite, including the \`@\` alias for root imports.

---

## ⚙️ Configuration & Assumptions

* **Stack:** Vite + React + TypeScript.
* **Styling:** Tailwind CSS is currently injected via CDN in \`index.html\` for rapid prototyping.
* **Import Mapping:** Uses \`importmap\` in \`index.html\` to load React packages from \`esm.sh\` (Note: Recommended to migrate to local modules for production).
* **Path Aliases:** The \`@\` symbol is mapped to the project root in \`vite.config.ts\`.

---

## 💡 Roadmap & Feedback

To prepare this project for a full production release, the following improvements are suggested:

* [ ] **Migrate Tailwind:** Move from CDN to a local installation (\`npm install -D tailwindcss postcss autoprefixer\`) to enable tree-shaking and custom configuration.
* [ ] **Dependency Management:** Remove \`importmap\` usage in favor of standard \`node_modules\` imports for stability.
* [ ] **Scripts:** Add \`lint\`, \`format\`, and \`test\` scripts to \`package.json\`.
* [ ] **Audio Polish:** Implement persistence for audio playback (resume position) and improve accessibility (keyboard controls).
* [ ] **Documentation:** Expand the README to include contributing guidelines and license information.