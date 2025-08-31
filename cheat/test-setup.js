const fs = require('fs');
const path = require('path');

console.log('🔍 Interview Assistant Setup Verification');
console.log('=====================================\n');

// Check if required files exist
const requiredFiles = [
  'package.json',
  'electron/main.js',
  'electron/preload.js',
  'backend/server.js',
  'src/App.js',
  'src/index.js',
  'src/index.css',
  'public/index.html',
  'tailwind.config.js',
  'postcss.config.js',
  'config/app.config.js'
];

console.log('📁 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

console.log('\n📦 Checking package.json...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const requiredDeps = ['react', 'electron', 'express', 'openai', 'sqlite3'];
  const requiredDevDeps = ['tailwindcss', 'autoprefixer'];
  
  console.log('Dependencies:');
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
      console.log(`✅ ${dep}: ${packageJson.dependencies[dep]}`);
    } else {
      console.log(`❌ ${dep} - MISSING`);
      allFilesExist = false;
    }
  });
  
  console.log('\nDev Dependencies:');
  requiredDevDeps.forEach(dep => {
    if (packageJson.devDependencies && packageJson.devDependencies[dep]) {
      console.log(`✅ ${dep}: ${packageJson.devDependencies[dep]}`);
    } else {
      console.log(`❌ ${dep} - MISSING`);
      allFilesExist = false;
    }
  });
  
  console.log('\n📋 Scripts:');
  const requiredScripts = ['start', 'dev', 'build', 'electron'];
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      console.log(`✅ ${script}: ${packageJson.scripts[script]}`);
    } else {
      console.log(`❌ ${script} - MISSING`);
      allFilesExist = false;
    }
  });
  
} catch (error) {
  console.log('❌ Error reading package.json:', error.message);
  allFilesExist = false;
}

console.log('\n🔧 Environment Setup:');
if (fs.existsSync('env.example')) {
  console.log('✅ env.example found');
  console.log('⚠️  Remember to create .env file with your OpenAI API key');
} else {
  console.log('❌ env.example - MISSING');
  allFilesExist = false;
}

console.log('\n📊 Summary:');
if (allFilesExist) {
  console.log('🎉 All files and dependencies are properly configured!');
  console.log('\n🚀 Next steps:');
  console.log('1. Run: npm install');
  console.log('2. Copy env.example to .env and add your OpenAI API key');
  console.log('3. Run: npm run dev');
  console.log('\n💡 Use Ctrl+Space to toggle the overlay window');
  console.log('💡 Use Ctrl+Shift+Q to quit the application');
} else {
  console.log('⚠️  Some files or dependencies are missing. Please check the errors above.');
}

console.log('\n📚 For more information, see README.md');
