# AI Resume Analyzer

![AI Resume Analyzer Banner](https://img.shields.io/badge/AI-Powered-blue) ![License](https://img.shields.io/badge/License-MIT-green)

A professional AI-powered tool designed to bridge the gap between student resumes and industry standards. By leveraging Google's Gemini AI, this application provides instant, actionable feedback to help users land their dream internships.

## � Summary

The AI Resume Analyzer is a modern web application that allows users to upload their resumes (PDF format) and receive immediate, detailed analysis. It evaluates the resume against Applicant Tracking System (ATS) standards, identifies missing skills, and offers personalized suggestions for improvement.

## 🛑 The Problem

Most students create their resumes at the last minute and do not focus on key skills, proper structure, or ATS-friendly keywords. As a result, many qualified candidates are rejected by automated screening systems before a human recruiter even sees their application.

## 💡 The Solution

To solve this problem, I created the **AI Resume Analyzer and Feedback Tool**.

When a user uploads a resume, the system:
1.  **Extracts Text**: Parses the content from the PDF document.
2.  **Analyzes**: Uses Google Gemini AI to evaluate the resume's content, structure, and impact.
3.  **Scores**: Calculates an ATS compatibility score.
4.  **Advises**: Provides a detailed breakdown of strengths, weaknesses, and specific missing skills.

## 🏗️ Architecture

The application is built using a modern, responsive, and serverless architecture:

-   **Frontend**: React.js with Vite for a fast and dynamic user interface.
-   **Styling**: Custom CSS with a responsive design system.
-   **Authentication**: Firebase Authentication (Email/Password & Google).
-   **AI Engine**: Google Gemini API for natural language understanding and analysis.
-   **PDF Processing**: `pdfjs-dist` for efficient client-side text extraction.
-   **Routing**: `react-router-dom` for seamless navigation.

### Tech Stack
| Component | Technology |
|-----------|------------|
| Core | React 18, Vite |
| Languages | JavaScript (ES6+), CSS3 |
| Backend/Auth | Firebase |
| AI Model | Google Gemini Pro |
| Icons | Lucide React |

## 🚀 How to Use

### Prerequisites
- Node.js installed on your machine.
- A Firebase project set up.
- A Google Cloud API key with Gemini access.

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/rubeshscoby/AI-Resume-Analyzer.git
    cd AI-Resume-Analyzer
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    - Create a `.env` file in the root directory.
    - Add your API keys (see `.env.example` if available, or use the format below):
    ```env
    VITE_GEMINI_API_KEY=your_gemini_key
    VITE_FIREBASE_API_KEY=your_firebase_key
    ...
    ```

4.  **Run the Application**
    ```bash
    npm run dev
    ```
    The app will start at `http://localhost:5173`.

5.  **Analyze a Resume**
    - Sign up or Log in.
    - Navigate to the Dashboard.
    - Click "Select PDF File" and upload a resume.
    - Click "Analyze Resume" to see the results.

---
*Built with ❤️ for better career opportunities.*
