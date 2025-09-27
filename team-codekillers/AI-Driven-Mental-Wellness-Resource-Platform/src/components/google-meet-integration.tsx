"use client";

import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { Video, Calendar, ExternalLink, LogOut, User } from "lucide-react";

interface GoogleMeetIntegrationProps {
  therapistName: string;
  selectedDate: string;
  selectedTime: string;
  notes: string;
  onMeetCreated: (meetLink: string, calendarLink: string) => void;
}

export function GoogleMeetIntegration({
  therapistName,
  selectedDate,
  selectedTime,
  notes,
  onMeetCreated,
}: GoogleMeetIntegrationProps) {
  const { data: session, status } = useSession();
  const [isCreatingMeet, setIsCreatingMeet] = useState(false);
  const [meetDetails, setMeetDetails] = useState<{
    meetLink: string;
    calendarLink: string;
  } | null>(null);

  const handleSignIn = () => {
    signIn("google", { callbackUrl: "/booking" });
  };

  const handleSignOut = () => {
    signOut();
    setMeetDetails(null);
  };

  const createGoogleMeet = async () => {
    if (!session || !selectedDate || !selectedTime) return;

    setIsCreatingMeet(true);
    try {
      const response = await fetch("/api/google-meet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          therapistName,
          date: selectedDate,
          time: selectedTime,
          duration: 60,
          notes,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const meetLink = data.meetLink;
        const calendarLink = data.calendarLink;
        
        setMeetDetails({ meetLink, calendarLink });
        onMeetCreated(meetLink, calendarLink);
      } else {
        alert("Failed to create Google Meet session. Please try again.");
      }
    } catch (error) {
      console.error("Error creating Google Meet:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsCreatingMeet(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="animate-pulse">
          <div className="h-4 w-32 rounded bg-white/10"></div>
          <div className="mt-4 h-12 rounded-2xl bg-white/10"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/15 via-blue-500/5 to-transparent p-6 backdrop-blur-xl shadow-lg shadow-blue-500/10">
      <div className="flex items-center gap-2 mb-4">
        <Video className="h-5 w-5 text-blue-400" />
        <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-200">
          Google Meet Integration
        </h3>
      </div>

      {!session ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Sign in with Google to automatically create a Meet link and calendar event for your therapy session.
          </p>
          <button
            onClick={handleSignIn}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-blue-400" />
              <div>
                <p className="text-sm font-medium text-white">{session.user?.name}</p>
                <p className="text-xs text-slate-300">{session.user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>

          {!meetDetails ? (
            <div className="space-y-3">
              <p className="text-sm text-slate-300">
                Create a Google Meet link and calendar event for your session with {therapistName}.
              </p>
              {selectedDate && selectedTime ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm text-slate-200">
                    <strong>Session:</strong> {new Date(selectedDate).toLocaleDateString()} at {selectedTime}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-amber-300">
                  Please select a date and time first to create the Meet link.
                </p>
              )}
              <button
                onClick={createGoogleMeet}
                disabled={isCreatingMeet || !selectedDate || !selectedTime}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/40 ${
                  isCreatingMeet || !selectedDate || !selectedTime
                    ? "cursor-not-allowed border border-white/10 bg-white/5 text-slate-400"
                    : "bg-blue-500 text-white shadow-lg shadow-blue-500/30 hover:bg-blue-400"
                }`}
              >
                {isCreatingMeet ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
                    Creating Meet Link...
                  </>
                ) : (
                  <>
                    <Video className="h-4 w-4" />
                    Create Google Meet
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-3">
                <p className="text-sm font-semibold text-emerald-200">
                  ✓ Google Meet session created successfully!
                </p>
              </div>
              <div className="space-y-2">
                <a
                  href={meetDetails.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/30"
                >
                  <Video className="h-4 w-4" />
                  Join Google Meet
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={meetDetails.calendarLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  <Calendar className="h-4 w-4" />
                  View in Calendar
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}