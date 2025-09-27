# Google Meet Integration Troubleshooting Guide

## Issues Fixed ✅

### 1. JWT Session Error (RESOLVED)
**Problem**: `JWT_SESSION_ERROR` - decryption operation failed
**Solution**: Updated `NEXTAUTH_SECRET` in `.env.local` file with a proper 64-character secure key

### 2. Google OAuth Client ID Error (RESOLVED)
**Problem**: `SIGNIN_OAUTH_ERROR` - client_id is required
**Solution**: 
- Added proper environment variable validation
- Exported `authOptions` from NextAuth configuration
- Added explicit session strategy and secret configuration

## Current Status 🟢
- ✅ Development server running without errors
- ✅ NextAuth configuration properly set up
- ✅ Google OAuth provider configured with calendar scopes
- ✅ Environment variables correctly loaded
- ✅ API routes properly configured

## Testing the Integration

### To test Google Sign-in:
1. Navigate to `http://localhost:3000/booking`
2. Select a therapist, date, and time
3. In the "Google Meet Integration" section, click "Sign in with Google"
4. You should be redirected to Google's OAuth consent screen
5. Grant calendar permissions
6. You'll be redirected back to the booking page, now signed in
7. Click "Create Google Meet" to generate a Meet link

### If you still encounter issues:

#### Browser Cache Issues
Clear your browser's cookies and local storage for `localhost:3000`:
- Open Developer Tools (F12)
- Go to Application/Storage tab
- Clear Site Data for localhost:3000

#### Google OAuth Setup
Ensure your Google Cloud Console project has:
- ✅ Calendar API enabled
- ✅ OAuth 2.0 credentials configured
- ✅ Authorized redirect URIs including: `http://localhost:3000/api/auth/callback/google`

#### Environment Variables
Verify all environment variables are set correctly in `.env.local`:
```
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret  
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=b3f8c7e9a1d6f2e4c8b5a9d3e7f1c6b2a8e4d9c5f1e7b3a6d2c8f4e9b1d5c7a3
```

#### Development Server
If issues persist, restart the development server:
```powershell
# Stop any running processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force

# Clear Next.js cache
Remove-Item .next -Recurse -Force -ErrorAction SilentlyContinue

# Start fresh
npm run dev
```

## Expected Behavior
1. **Sign In**: Click "Sign in with Google" → OAuth flow → Return to booking page signed in
2. **Meet Creation**: Select date/time → Click "Create Google Meet" → Get Meet link and calendar event
3. **Calendar Integration**: Event appears in Google Calendar with Meet link attached
4. **Meeting Access**: Click "Join Google Meet" to start the video call

## Support
If you continue to experience issues, check:
- Browser console for JavaScript errors
- Terminal output for server-side errors
- Network tab in DevTools for failed API requests