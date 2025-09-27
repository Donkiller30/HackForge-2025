# Google Meet Integration Documentation

## Overview
The booking page now includes Google Meet integration that allows users to:
- Sign in with their Google account
- Automatically generate Google Meet links for therapy sessions
- Create calendar events with Meet links
- View and access the Meet links directly from the booking interface

## Features

### 1. Google Authentication
- Users can sign in with their Google account using OAuth 2.0
- Requests permissions for Google Calendar access to create events
- Displays user profile information when signed in

### 2. Meet Link Generation
- Automatically creates a Google Meet link when a booking is confirmed
- Integrates with Google Calendar API to schedule the session
- Sends calendar invitations to participants
- Sets up appropriate reminders (1 day and 30 minutes before)

### 3. User Interface
The Google Meet integration appears as a card in the booking sidebar with:
- Sign in/out functionality
- Session details display
- One-click Meet link generation
- Direct links to join the Meet or view in calendar

## How to Use

### For Users:
1. Go to the booking page (`/booking`)
2. Select a therapist, date, and time
3. In the "Google Meet Integration" section:
   - Click "Sign in with Google" 
   - Grant calendar permissions
   - Click "Create Google Meet" to generate the link
4. Use the provided Meet link to join the session
5. Check your Google Calendar for the scheduled event

### For Developers:

#### API Routes:
- `GET/POST /api/auth/[...nextauth]` - NextAuth configuration for Google OAuth
- `POST /api/google-meet` - Creates Google Meet sessions and calendar events

#### Components:
- `GoogleMeetIntegration` - Main integration component
- `SessionProvider` - NextAuth session provider wrapper

#### Required Environment Variables:
```
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret
```

## Technical Implementation

### Authentication Flow:
1. NextAuth handles OAuth 2.0 flow with Google
2. Requests calendar scopes for event creation
3. Stores access/refresh tokens in session

### Meet Link Creation:
1. Uses Google Calendar API to create events
2. Enables `hangoutsMeet` conference solution
3. Extracts Meet link from conference data
4. Returns both Meet link and calendar event link

### Dependencies:
- `next-auth` - Authentication
- `googleapis` - Google API client
- `google-auth-library` - Authentication helpers

## Security Considerations

- All API routes verify user authentication
- Calendar access is scoped to the minimum required permissions
- Refresh tokens are securely stored in session
- Meet links are only generated for authenticated users

## Future Enhancements

Possible improvements:
- Add therapist email to calendar invitations
- Support for different time zones
- Integration with therapist availability systems
- Meeting recording options
- Custom Meet room settings