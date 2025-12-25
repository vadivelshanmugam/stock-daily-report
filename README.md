# 🚂 n8n Stock Monitor - Railway Deployment

Deploy your Indian stock price monitoring system to Railway with auto-scaling and persistent storage.

## 📦 What's Included

- `package.json` - Node.js dependencies
- `Dockerfile` - Railway deployment configuration
- `railway.toml` - Railway-specific settings
- `stock-monitor-workflow.json` - Your configured workflow
- `deploy.js` - Deployment helper script

## 🚀 Quick Deploy

1. **Run the deployment script:**
   ```bash
   node deploy.js
   ```
   This generates secure credentials and shows deployment steps.

2. **Create GitHub Repository:**
   - Create new repo: `n8n-stock-monitor`
   - Upload all files from this `railway-deploy/` folder
   - Push to GitHub

3. **Deploy on Railway:**
   - Connect your GitHub repo to Railway
   - Railway auto-detects the Dockerfile
   - Deployment takes ~2-3 minutes

4. **Configure Environment Variables:**
   In Railway dashboard → Variables, add:
   ```
   N8N_ENCRYPTION_KEY=B2D5ACC1CB3A07285A5CD4FB579C8C40
   N8N_BASIC_AUTH_PASSWORD=hO084VXPlrEHbofW
   WEBHOOK_URL=https://your-app-name.up.railway.app/
   ```

5. **Access Your n8n:**
   - URL: `https://your-app-name.up.railway.app/`
   - Login: `admin` / `hO084VXPlrEHbofW`

6. **Import Workflow:**
   - n8n → Workflows → Import from File
   - Upload `stock-monitor-workflow.json`
   - Configure Google Sheets & WhatsApp credentials

## 🔐 Security Notes

- **Never commit** the actual `deploy.js` output to Git
- Use the generated credentials from your local run
- Change passwords after first login
- Enable 2FA if available

## 📊 Features

- ✅ Railway auto-scaling
- ✅ Persistent data storage
- ✅ HTTPS included
- ✅ 24/7 uptime
- ✅ Easy credential management
- ✅ Built-in monitoring

## 💰 Pricing

- **Railway Free Tier**: $5/month included
- **Additional Usage**: ~$0.01-0.05/hour
- **Total Expected**: $5-10/month

## 🆘 Need Help?

- 📖 [Railway Docs](https://docs.railway.app/)
- 🤖 [n8n Docs](https://docs.n8n.io/)
- 💬 [Railway Discord](https://discord.gg/railway)
- 👥 [n8n Community](https://community.n8n.io/)

---

**🎯 Your stock monitoring system will be live on Railway in under 15 minutes!**
