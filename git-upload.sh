#!/bin/bash

# NeNe's Daycare Website - Git Upload Script
echo "🚀 Uploading NeNe's Daycare Website to GitHub..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Run this script from the nenes-daycare-website directory"
    echo "   Make sure you can see package.json in the current folder"
    exit 1
fi

# Initialize git if needed
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add your remote repository
echo "🔗 Setting up GitHub remote..."
git remote remove origin 2>/dev/null || true
git remote add origin git@github.com:wesfin32/nenes-daycare-navasota.git

# Add all files (except node_modules - .gitignore handles this)
echo "📁 Adding files..."
git add .

# Commit with a descriptive message
echo "💾 Committing files..."
git commit -m "Deploy NeNe's Daycare website - Complete Next.js site

- Professional daycare website for Navasota, Texas
- Responsive design with Tailwind CSS
- All 7 pages: Home, About, Age Groups, Services, Enrollment, Government Assistance, Contact
- SEO optimized with schema markup
- Government assistance information prominent
- Mobile-first design for families and case workers
- Ready for Vercel deployment

🚀 Built for NeNe's Daycare - Trusted childcare since 2009"

# Push to GitHub
echo "🌐 Pushing to GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ SUCCESS! Your website has been uploaded to GitHub!"
echo "🔗 Repository: https://github.com/wesfin32/nenes-daycare-navasota"
echo ""
echo "🚀 NEXT STEPS:"
echo "1. Go to vercel.com"
echo "2. Import from GitHub"
echo "3. Select: wesfin32/nenes-daycare-navasota"
echo "4. Deploy!"
echo ""
echo "🎉 Your NeNe's Daycare website will be live!"