import { withAuth } from "next-auth/middleware";

export default withAuth(
  // The Pages Middleware takes either a regular Next.js config object,
  // or a callback that receives an object with a `request` property.
  // Needed so we can customize the signIn and signOut URLs.
  {
    pages: {
      signIn: "/admin/login",
    },
    callbacks: {
      authorized: ({ token, isLoading }) => {
        // If the user is loading, don't authorize
        if (isLoading) return false;
        // Authorize if user is logged in
        return !!token;
      },
    },
  }
);

// Optionally, protect specific routes by adding them to the config
// config: {
//   matcher: [
//     '/admin/dashboard/:',
//     '/admin/rates/:',
//     '/admin/settings/:',
//     '/api/admin/:',
//   ],
// },