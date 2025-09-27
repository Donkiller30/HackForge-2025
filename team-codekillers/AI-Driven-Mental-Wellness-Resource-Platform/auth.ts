import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope:
            "openid email profile https://www.googleapis.com/auth/calendar.events",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }: { token: any; account?: any }) {
      if (account) {
        // Persist Google access token and expiry on first sign in or refresh
        // expires_at is in seconds epoch time
        // @ts-ignore
        token.accessToken = account.access_token;
        // @ts-ignore
        token.expires_at = account.expires_at;
        // @ts-ignore
        token.refresh_token = account.refresh_token ?? token.refresh_token;
      }
      return token;
    },
  async session({ session, token }: { session: any; token: any }) {
      // @ts-ignore
      session.accessToken = token.accessToken;
      // @ts-ignore
      session.expires_at = token.expires_at;
      return session;
    },
  },
});
