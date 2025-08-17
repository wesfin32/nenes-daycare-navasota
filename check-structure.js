// Run this file to check if your project structure is correct for Vercel
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking NeNe\'s Daycare Website Structure for Vercel...\n');

const requiredFiles = [
    'package.json',
    'next.config.ts', 
    'tsconfig.json',
    'src/app/page.tsx',
    'src/app/layout.tsx',
    'src/app/globals.css',
    'src/components/Navigation.tsx',
    'src/components/Footer.tsx'
];

const requiredFolders = [
    'src',
    'src/app',
    'src/app/about',
    'src/app/age-groups', 
    'src/app/services',
    'src/app/enrollment',
    'src/app/government-assistance',
    'src/app/contact',
    'src/components'
];

let allGood = true;

console.log('✅ Checking required files:');
requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`   ✓ ${file}`);
    } else {
        console.log(`   ❌ MISSING: ${file}`);
        allGood = false;
    }
});

console.log('\n✅ Checking required folders:');
requiredFolders.forEach(folder => {
    if (fs.existsSync(folder)) {
        console.log(`   ✓ ${folder}/`);
    } else {
        console.log(`   ❌ MISSING: ${folder}/`);
        allGood = false;
    }
});

console.log('\n' + '='.repeat(50));

if (allGood) {
    console.log('🎉 SUCCESS! Your project structure is correct for Vercel!');
    console.log('   You can deploy this to Vercel without issues.');
} else {
    console.log('❌ ISSUES FOUND! Your project is missing required files/folders.');
    console.log('   This is why Vercel shows the "pages or app directory" error.');
    console.log('\n💡 SOLUTION:');
    console.log('   1. Make sure you upload the ENTIRE nenes-daycare-website folder');
    console.log('   2. Don\'t upload the parent folder or just some files');
    console.log('   3. The src/app/ directory is essential for Next.js');
}

console.log('\n📁 Current directory contents:');
const items = fs.readdirSync('.');
items.forEach(item => {
    const isDir = fs.statSync(item).isDirectory();
    console.log(`   ${isDir ? '📁' : '📄'} ${item}`);
});

console.log('\n🔧 Run this command to check: node check-structure.js');