##  AI-Powered Resume Screener & Analyzer

### Project Overview

This is a full-stack, AI-driven application designed to streamline the hiring process by automatically parsing, analyzing, and ranking resumes. Leveraging modern NLP techniques, the screener quickly extracts essential information, identifies relevant skills, and provides a candidate score based on job description matching, saving HR and hiring teams significant time.

### Features

  * **Automated Parsing:** Extracts text and data from various file types (PDF, DOCX) using a dedicated resume parser.
  * **Job Description Matching (JDM):** Calculates a percentage-based relevance score for each resume against a provided job description using vector similarity.
  * **Skill Extraction:** Identifies and categorizes hard and soft skills using pre-trained NLP models.
  * **Candidate Ranking:** Ranks candidates based on JDM score, experience level, and critical keyword presence.
  * **Web Interface:** User-friendly interface for uploading resumes, inputting job descriptions, and viewing structured results.


### ⚙️ Installation & Setup

Follow these steps to get a copy of the project running on your local machine.

#### Prerequisites

  * Node.js (for the frontend)
  * Python 3.x (for the processing backend)
  * Git

#### Backend Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    cd YOUR_REPO_NAME
    ```
2.  **Navigate to the backend directory and set up the environment:**
    ```bash
    # Assuming your backend is in a 'server' or 'backend' folder
    cd server 
    python -m venv .venv
    source .venv/bin/activate  # On Windows: .venv\Scripts\activate
    ```
3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
4.  **Run the backend server:**
    ```bash
    python app.py  # or the command to start your main server file
    ```

#### Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    # Assuming your frontend is in a 'client' folder
    cd ../client
    ```
2.  **Install Node dependencies:**
    ```bash
    npm install
    ```
3.  **Start the React application:**
    ```bash
    npm start
    ```

The frontend should now be running on `http://localhost:3000`.

### 🚀 Usage

1.  **Upload:** Navigate to the main page and upload one or more resumes (PDF/DOCX).
2.  **Input:** Paste the specific job description text into the designated field.
3.  **Analyze:** Click the "Analyze & Rank" button.
4.  **Review:** The application will display a table showing each resume, its JDM score (e.g., 85%), extracted key skills, and a final recommendation.

### 📧 Contact

If you have any questions, feedback, or need collaboration, feel free to reach out\!

  * **GitHub:** [sreya09KA](https://www.google.com/search?q=https://github.com/sreya09KA)
 
