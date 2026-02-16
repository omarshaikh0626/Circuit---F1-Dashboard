# Circuit Project - Setup Instructions

## 🎯 What We Just Built

Congratulations! We've created the foundation of your F1 dashboard. Here's what's ready:

✅ Next.js 14 project with App Router
✅ Tailwind CSS configured with your F1 color scheme (red/black/white)
✅ Complete routing structure (/, /drivers, /teams, /schedule, /news, /ai-mechanic)
✅ Homepage with hero section matching your Figma design
✅ Navigation bar with all your pages
✅ Git repository initialized
✅ Comprehensive README documentation

## 📋 Next Steps - Follow These in VSCode

### Step 1: Download the Project Files

I've created all the files in this chat. You need to copy them to your computer:

1. **Create a folder** on your computer for the project:
   - Windows: `C:\Users\YourName\Projects\circuit`
   - Mac: `~/Projects/circuit`

2. **Download all the files** I've created by clicking the download button in this chat

3. **Extract the files** into your `circuit` folder

### Step 2: Open the Project in VSCode

1. Open VSCode
2. File → Open Folder
3. Select your `circuit` folder
4. VSCode will open with your project

### Step 3: Configure Git (One-time setup)

Open the VSCode terminal (Terminal → New Terminal or `` Ctrl + ` ``) and run:

```bash
# Set your Git username (use your actual name)
git config --global user.name "Your Name"

# Set your Git email (use your GitHub email)
git config --global user.email "your-email@example.com"
```

**Why?** Git needs to know who you are to track your commits.

### Step 4: Make Your First Commit

Now that Git knows who you are, let's commit:

```bash
# Make sure you're in the project directory
cd circuit

# Stage all files
git add .

# Create your first commit
git commit -m "feat: initial project setup with Next.js, Tailwind CSS, and basic routing"
```

**Explanation:**
- `git add .` = "Include all files in the next save point"
- `git commit -m "message"` = "Create a save point with this description"

### Step 5: Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the **+** icon (top right) → **New repository**
3. Repository name: `circuit`
4. Description: `F1 Dashboard with AI chatbot`
5. Keep it **Public** (or Private if you prefer)
6. **DO NOT** initialize with README (we already have one)
7. Click **Create repository**

### Step 6: Connect Your Local Code to GitHub

GitHub will show you commands. Copy and run these in your terminal:

```bash
# Add GitHub as the remote origin (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/circuit.git

# Push your code to GitHub
git branch -M main
git push -u origin main
```

**What this does:**
- `git remote add origin` = "Connect to this GitHub repository"
- `git push -u origin main` = "Upload my code to GitHub"

### Step 7: Install Dependencies

Now let's install all the packages your project needs:

```bash
# Install Node.js packages
npm install
```

**What this installs:**
- `next` - The Next.js framework
- `react` & `react-dom` - React library
- `tailwindcss` - CSS framework
- `autoprefixer` & `postcss` - CSS processing tools

This will take 1-2 minutes. You'll see a `node_modules` folder appear (don't worry, it's in .gitignore).

### Step 8: Run the Development Server

Time to see your site!

```bash
npm run dev
```

You should see:
```
> circuit@0.1.0 dev
> next dev

- ready started server on 0.0.0.0:3000
- Local:        http://localhost:3000
```

**Open your browser to:** [http://localhost:3000](http://localhost:3000)

You should see your F1 dashboard with:
- "THE FASTEST EVOLUTION" hero section
- Navigation bar (NEWS, DRIVERS, TEAMS, SCHEDULE)
- AI MECHANIC and WATCH LIVE buttons
- Placeholder upcoming races
- Latest news section

### Step 9: Test Navigation

Click through the navigation links:
- Home → Should show hero section
- News → Placeholder page
- Drivers → Placeholder page
- Teams → Placeholder page
- Schedule → Placeholder page
- AI Mechanic → Chatbot placeholder

All working? **Awesome! You just built your first Next.js app! 🎉**

## 🔄 Daily Git Workflow

From now on, when you make changes:

```bash
# 1. Check what changed
git status

# 2. Stage your changes
git add .

# 3. Commit with a descriptive message
git commit -m "feat: added driver profile component"

# 4. Push to GitHub
git push
```

**Commit message prefixes:**
- `feat:` - New feature
- `fix:` - Bug fix
- `style:` - UI/design changes
- `docs:` - Documentation
- `refactor:` - Code improvement

## 🐛 Troubleshooting

### "Port 3000 is already in use"

Something else is using port 3000:

```bash
# Windows
npx kill-port 3000

# Mac/Linux
lsof -ti:3000 | xargs kill

# Then try again
npm run dev
```

### "Cannot find module..."

Node modules not installed:

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Changes not showing in browser

Hard refresh your browser:
- **Windows**: `Ctrl + Shift + R`
- **Mac**: `Cmd + Shift + R`

### Git push asks for username/password repeatedly

Set up SSH or use Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Give it `repo` permissions
4. Use token instead of password

## ✅ Checklist - Did Everything Work?

- [ ] Project folder created
- [ ] Git configured with your name/email
- [ ] First commit created
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Site visible at localhost:3000
- [ ] Navigation works

## 🎓 What You Just Learned

1. **Next.js Project Structure** - How files and folders are organized
2. **Git Basics** - Initialize, add, commit, push
3. **GitHub** - Cloud code storage
4. **npm** - Package manager for JavaScript
5. **Development Server** - Running your app locally
6. **Routing** - How URLs map to pages

## 🚀 What's Next?

In our next session, we'll:
1. Connect to the Ergast F1 API
2. Fetch real race data
3. Display it on your schedule page
4. Make your first API call!

---

**Questions? Issues? Let me know and I'll help troubleshoot!**

Remember: Making mistakes is part of learning. If something doesn't work, we'll figure it out together! 🏎️
