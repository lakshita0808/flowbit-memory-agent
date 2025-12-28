# Setup Guide for Deliverables

## 📦 Deliverables Checklist

- [x] ✅ Working code
- [ ] 🔗 GitHub link (follow steps below)
- [x] ✅ README (explaining design/logic)
- [x] ✅ Demo Runner script (`npm run demo`)
- [ ] 🎥 Video showing demo

## 🔗 GitHub Setup Instructions

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right → "New repository"
3. Repository name: `flowbit-memory-agent`
4. Description: "Intelligent invoice processing system with learning capabilities"
5. Choose **Public** or **Private** (as required)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### Step 2: Push Your Code to GitHub

Run these commands in your terminal (from the project directory):

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/flowbit-memory-agent.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

**Alternative (if using SSH):**
```bash
git remote add origin git@github.com:YOUR_USERNAME/flowbit-memory-agent.git
git branch -M main
git push -u origin main
```

### Step 3: Verify GitHub Link

After pushing, your repository will be available at:
```
https://github.com/YOUR_USERNAME/flowbit-memory-agent
```

Copy this link for submission.

## 🎥 Demo Video Creation Guide

### What to Show in the Video

1. **Introduction (30 seconds)**
   - Show the project structure
   - Explain what the system does

2. **Fresh Start (1 minute)**
   - Clear the database: `npm run clear-db`
   - Show empty database state

3. **Run the Demo (2-3 minutes)**
   - Run: `npm run demo`
   - Show the output for first invoice (INV-A-001)
   - Highlight: "No vendor memories" → requires review
   - Show learning message: "Learned serviceDate mapping"

4. **Show Learning in Action (2-3 minutes)**
   - Show second invoice (INV-A-002) from same vendor
   - Highlight: "Found 1 vendor memories"
   - Show: "Applied learned pattern"
   - Show: Auto-approved (no review needed)
   - Explain the improvement

5. **Show Different Features (2-3 minutes)**
   - Show Parts AG invoice with VAT recalculation
   - Show Freight & Co with SKU mapping and discount terms
   - Show PO matching

6. **Summary (30 seconds)**
   - Explain how the system learns over time
   - Show the database file (optional: open with SQLite browser)

### Recording Tips

1. **Screen Recording Tools:**
   - **Mac**: QuickTime Player (built-in) or ScreenFlow
   - **Windows**: OBS Studio (free) or Windows Game Bar
   - **Online**: Loom, Screencast-O-Matic

2. **Best Practices:**
   - Record in 1080p or higher
   - Speak clearly and explain what you're doing
   - Zoom in on terminal output for readability
   - Keep video under 10 minutes
   - Edit out any mistakes/pauses

3. **Script Example:**
   ```
   "Hello, this is a demo of the Flowbit Memory Agent.
   First, I'll clear the database to start fresh..."
   [Run npm run clear-db]
   "Now I'll run the demo to show learning over time..."
   [Run npm run demo]
   "As you can see, the first invoice requires review..."
   "After learning, the second invoice uses the learned pattern..."
   ```

### Video Upload Options

1. **YouTube** (recommended):
   - Upload as unlisted or public
   - Copy the share link

2. **Google Drive**:
   - Upload video file
   - Share with "Anyone with the link"
   - Copy the share link

3. **Other Options**:
   - Vimeo, Dropbox, OneDrive, etc.

### Video Link Format for Email

```
Subject: Flowbit Memory Agent - Submission

Deliverables:
1. GitHub Repository: https://github.com/YOUR_USERNAME/flowbit-memory-agent
2. Demo Video: [YOUR_VIDEO_LINK]
3. README: Included in repository
4. Demo Script: npm run demo
```

## 🧪 Quick Test Before Submission

Run these commands to ensure everything works:

```bash
# 1. Clear database
npm run clear-db

# 2. Run demo
npm run demo

# 3. Verify output shows learning
# Should see:
# - First invoice: "Found 0 vendor memories"
# - Learning message after first invoice
# - Second invoice: "Found 1 vendor memories"
# - Improved confidence/auto-approval
```

## 📋 Final Checklist

Before submitting:

- [ ] Code is pushed to GitHub
- [ ] README is complete and accurate
- [ ] Demo script runs without errors
- [ ] Video is recorded and uploaded
- [ ] Video link is accessible
- [ ] All deliverables are mentioned in email

## 🆘 Troubleshooting

### Git Push Issues

If you get authentication errors:
```bash
# Use personal access token instead of password
# GitHub → Settings → Developer settings → Personal access tokens
# Create token with 'repo' permissions
```

### Demo Not Working

```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Clear and retry
npm run clear-db
npm run demo
```

### Video Quality Issues

- Record in full screen for better quality
- Use a good microphone or external mic
- Ensure good lighting if showing your face
- Test audio levels before recording

---

**Good luck with your submission! 🚀**

