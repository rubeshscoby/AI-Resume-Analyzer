# Firebase Setup Guide for Resume Analyzer

Follow these exact steps to fix the "api-key-not-valid" error and enable login.

## Step 1: Create Project
1.  Go to [Firebase Console](https://console.firebase.google.com/).
2.  Click **"Add project"**.
3.  Name it `Resume-Analyzer` (or anything you like).
4.  Disable Google Analytics for now (it saves time) and click **"Create project"**.
5.  Click **"Continue"** once it's ready.

## Step 2: Enable Authentication
1.  In the left sidebar, click **Build** -> **Authentication**.
2.  Click **"Get started"**.
3.  Under "Sign-in method", click **"Email/Password"**.
4.  Toggle **"Enable"** (the top switch).
5.  Click **"Save"**.

## Step 3: Get Your Keys
1.  Click the **Gear Icon** ⚙️ (next to Project Overview at the top left) -> Select **Project settings**.
2.  Scroll down to the bottom section called **"Your apps"**.
3.  Click the **Web Icon** (`</>`).
4.  Enter a nickname (e.g., `ResumeApp`) and click **"Register app"**.
5.  You will see a code block with `const firebaseConfig = { ... };`.
6.  **COPY** the values inside the quotes for each key.

## Step 4: Add to project
1.  Open the file `.env` in your project folder `c:\Users\user\OneDrive\Desktop\Intern_project\.env`.
2.  Replace `PLACEHOLDER_KEY` with the values you just copied.

**Example of how your .env should look:**
```env
VITE_FIREBASE_API_KEY=AIzaSyD... (copy this from apiKey)
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com (copy from authDomain)
VITE_FIREBASE_PROJECT_ID=your-project (copy from projectId)
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com (copy from storageBucket)
VITE_FIREBASE_MESSAGING_SENDER_ID=123456... (copy from messagingSenderId)
VITE_FIREBASE_APP_ID=1:123456... (copy from appId)
```

## Step 5: Restart Server !IMPORTANT
1.  Go to your terminal where `npm run dev` is running.
2.  Press **Ctrl + C** to stop it.
3.  Run `npm run dev` again.
4.  Try Signing Up.
