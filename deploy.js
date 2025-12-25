/**
 * Railway Deployment Helper for n8n Stock Monitor
 *
 * Run: node deploy.js
 * This generates secure credentials and deployment instructions
 */

const crypto = require('crypto');

// Generate secure credentials
const encryptionKey = crypto.randomBytes(16).toString('hex').toUpperCase();
const adminPassword = crypto.randomBytes(12).toString('base64').replace(/[^a-zA-Z0-9]/g, '');

console.log('🚂 RAILWAY DEPLOYMENT CONFIGURATION');
console.log('===================================\n');

// Display generated credentials
console.log('🔐 GENERATED SECURE CREDENTIALS:');
console.log('================================');
console.log(`N8N_ENCRYPTION_KEY=${encryptionKey}`);
console.log(`N8N_BASIC_AUTH_PASSWORD=${adminPassword}`);
console.log(`N8N_BASIC_AUTH_USER=admin\n`);

// Railway deployment instructions
console.log('📋 DEPLOYMENT STEPS:');
console.log('===================\n');

console.log('1. 🎯 Create Railway Project:');
console.log('   • Go to https://railway.app');
console.log('   • Click "New Project" → "Deploy from GitHub"');
console.log('   • Connect your GitHub account\n');

console.log('2. 📦 Push Code to GitHub:');
console.log('   • Create new repository: "n8n-stock-monitor"');
console.log('   • Copy all files from railway-deploy/ folder');
console.log('   • Push to GitHub\n');

console.log('3. 🚀 Deploy on Railway:');
console.log('   • Select your repository in Railway');
console.log('   • Railway will auto-detect Dockerfile');
console.log('   • Wait for deployment to complete (~2-3 minutes)\n');

console.log('4. ⚙️ Configure Environment Variables:');
console.log('   • In Railway dashboard → Your Project → Variables');
console.log('   • Add these variables:');
console.log(`     N8N_ENCRYPTION_KEY = ${encryptionKey}`);
console.log(`     N8N_BASIC_AUTH_PASSWORD = ${adminPassword}`);
console.log('     WEBHOOK_URL = https://your-app-name.up.railway.app/');
console.log('   • Redeploy after adding variables\n');

console.log('5. 🌐 Get Your n8n URL:');
console.log('   • Go to Railway → Your Project → Settings → Domains');
console.log('   • Copy the Railway domain (e.g., https://n8n-stock-monitor.up.railway.app/)');
console.log('   • Update WEBHOOK_URL variable with your actual domain\n');

console.log('6. 🔑 Access n8n:');
console.log('   • Open your Railway URL');
console.log(`   • Login: admin / ${adminPassword}\n`);

console.log('7. 📤 Import Stock Monitor Workflow:');
console.log('   • In n8n → Workflows → Import from File');
console.log('   • Upload: ../stock-monitor-workflow.json');
console.log('   • Configure Google Sheets & WhatsApp credentials\n');

console.log('8. 🧪 Test & Activate:');
console.log('   • Test individual nodes');
console.log('   • Execute full workflow manually');
console.log('   • Click "Activate" for auto-monitoring\n');

console.log('💰 COST ESTIMATES:');
console.log('=================');
console.log('• Railway Free Tier: ~$5/month included');
console.log('• Additional usage: ~$0.01-0.05/hour depending on usage');
console.log('• Total expected cost: $5-10/month\n');

console.log('🔍 MONITORING YOUR DEPLOYMENT:');
console.log('==============================');
console.log('• Railway Dashboard → Logs: View application logs');
console.log('• Railway Dashboard → Metrics: Monitor usage');
console.log('• n8n UI → Executions: Check workflow runs');
console.log('• Check WhatsApp for stock alerts\n');

console.log('🆘 TROUBLESHOOTING:');
console.log('==================');
console.log('• Deployment fails: Check Railway build logs');
console.log('• Cannot access n8n: Verify environment variables');
console.log('• Workflow errors: Check n8n execution logs');
console.log('• No WhatsApp messages: Test credentials separately\n');

console.log('📞 SUPPORT RESOURCES:');
console.log('====================');
console.log('• Railway Docs: https://docs.railway.app/');
console.log('• n8n Docs: https://docs.n8n.io/');
console.log('• Railway Community: https://discord.gg/railway');
console.log('• n8n Community: https://community.n8n.io/\n');

console.log('✅ READY FOR DEPLOYMENT!');
console.log('========================');
console.log('Your secure credentials are generated above.');
console.log('Follow the steps to deploy n8n and import your stock monitor.');
console.log('The whole process should take about 15-20 minutes.\n');

console.log('🎯 QUICK CHECKLIST:');
console.log('==================');
console.log('□ GitHub repository created');
console.log('□ Code pushed to GitHub');
console.log('□ Railway project connected');
console.log('□ Environment variables set');
console.log('□ n8n accessible via Railway URL');
console.log('□ Workflow imported successfully');
console.log('□ Credentials configured');
console.log('□ Workflow tested and activated');
console.log('□ WhatsApp receiving test messages\n');

console.log('🚀 HAPPY DEPLOYING! Your stock monitor will be live soon! 📈🤖');
