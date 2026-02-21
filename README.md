# AI Resume Architect

A premium, professional, AI-powered Resume Builder designed to help users craft optimal, ATS-friendly resumes. This application lets you input your details, choose from multiple premium templates, get an AI analysis of your resume formatting, and export flawlessly to PDF.

## 🚀 Key Features

*   **Dynamic Resume Editor**: A comprehensive interface to manage Personal Info, Summary, Experience, Education, Skills, Projects, and Certifications.
*   **8 Premium Templates**: Choose between Classic, Modern, Onyx, Technical, Executive, Coral, Chronological, and Compact layouts.
*   **AI-Powered ATS Scan**: Integrated with the Gemini API to analyze your resume and give it an ATS score, highlighting critical findings and missing keywords.
*   **Pixel-Perfect PDF Export**: Uses `react-to-print` to guarantee the generated templates are exported perfectly to A4 dimensions.
*   **Local State Management (JSON)**: Save your progress as a JSON file and load it back later to avoid losing your work.
*   **Premium Glassmorphic UI**: High-end interface design using custom tailored Tailwind CSS themes, Inter/Outfit fonts, and smooth micro-animations.

## 💻 Tech Stack

*   **Frontend**: React (Vite) + TypeScript
*   **Styling**: Tailwind CSS (v3 with custom `dark` and `primary` palettes)
*   **Icons**: Lucide React
*   **AI Integration**: `@google/generative-ai`
*   **PDF Generation**: `react-to-print`

## ⚙️ Getting Started

### Prerequisites

You need **Node.js** (v18 or higher) and npm installed on your machine.
You will also need a **Google Gemini API Key**. You can get a free one in Google AI Studio.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-resume-architect.git
    cd resume1
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory of the project, and add your Gemini API key:
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Start the Development Server:**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

## 📸 Usage

1.  **Fill your Details:** Use the left panel to input all your professional details.
2.  **Select a Template:** Use the dropdown in the header to preview your resume in different visual styles.
3.  **Check ATS Score:** Click the "ATS Scan" button to ping the built-in Gemini AI framework. It will analyze your resume contextually.
4.  **Save/Load Data:** Save your current editor state to a local JSON file, or load a previously saved one.
5.  **Export PDF:** Click the "Export PDF" button to print or seamlessly save your generated file as a PDF without any borders or artifacting.

