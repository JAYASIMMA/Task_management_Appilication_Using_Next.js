# Vercel Deployment Guide

## Quick Start

### Option 1: Deploy via GitHub (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/task-management-app.git
   git push -u origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository and click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add the following variables from your Supabase project:
     \`\`\`
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
     \`\`\`

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   \`\`\`bash
   npm i -g vercel
   \`\`\`

2. **Login to Vercel**
   \`\`\`bash
   vercel login
   \`\`\`

3. **Deploy**
   \`\`\`bash
   vercel
   \`\`\`

4. **Add Environment Variables**
   - Follow the prompts to set up your project
   - Add environment variables when prompted

## Environment Variables Setup

### From Supabase Dashboard:

1. Go to your Supabase project
2. Click "Settings" → "API"
3. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

### In Vercel Dashboard:

1. Go to your project
2. Settings → Environment Variables
3. Add each variable with the values from Supabase
4. Make sure `NEXT_PUBLIC_*` variables are available in all environments

## Database Setup

After deployment, you need to run the database initialization script:

1. Go to your Supabase project dashboard
2. Click "SQL Editor"
3. Click "New Query"
4. Copy the contents of `scripts/01-init-schema.sql`
5. Paste and run the query
6. Your database tables will be created

## Verify Deployment

1. Visit your Vercel URL
2. Try creating a task
3. Check if tasks are saved in Supabase
4. Test the history page
5. Test push notifications

## Troubleshooting

### Build Fails
- Check that all environment variables are set correctly
- Ensure Node.js version is compatible (16+)
- Check build logs in Vercel dashboard

### Database Connection Issues
- Verify Supabase credentials are correct
- Check that database tables exist (run SQL script)
- Ensure Row Level Security (RLS) policies allow access

### Push Notifications Not Working
- Browser must support Web Push API
- User must grant notification permission
- Check browser console for errors

## Custom Domain

1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (usually 24-48 hours)

## Monitoring

- **Analytics**: Vercel dashboard shows traffic and performance
- **Logs**: Check real-time logs in Vercel dashboard
- **Errors**: Monitor error tracking in Vercel dashboard

## Next Steps

- Set up CI/CD for automatic deployments on push
- Configure custom domain
- Set up monitoring and alerts
- Enable analytics
