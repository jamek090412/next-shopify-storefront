#!/usr/bin/env node

/**
 * Template cleanup script
 * Runs when someone uses this repository as a template
 * Updates package.json and README with new repository information
 */

const fs = require('fs');
const path = require('path');

function updatePackageJson() {
  const packagePath = path.join(__dirname, '..', '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  
  // Update repository URL placeholder
  packageJson.repository = 'https://github.com/USER/REPO.git';
  
  // Reset version for new projects
  packageJson.version = '1.0.0';
  
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
  console.log('✅ Updated package.json for new template usage');
}

function createTemplateReadme() {
  const readmePath = path.join(__dirname, '..', '..', 'README.template.md');
  const mainReadmePath = path.join(__dirname, '..', '..', 'README.md');
  
  if (fs.existsSync(readmePath)) {
    // Copy template README over main README
    const templateContent = fs.readFileSync(readmePath, 'utf8');
    fs.writeFileSync(mainReadmePath, templateContent);
    
    // Remove template file
    fs.unlinkSync(readmePath);
    console.log('✅ Applied template README');
  }
}

function updateEnvironmentFile() {
  const envPath = path.join(__dirname, '..', '..', '.env');
  
  // Remove existing .env file so users create their own
  if (fs.existsSync(envPath)) {
    fs.unlinkSync(envPath);
    console.log('✅ Removed existing .env file');
  }
}

// Run cleanup
console.log('🧹 Running template cleanup...');
updatePackageJson();
createTemplateReadme();
updateEnvironmentFile();
console.log('🎉 Template ready for use!');