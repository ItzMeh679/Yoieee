import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: [
    "/",
    "/memberships",
    "/api/webhooks/(.*)",
    "/_next/static/(.*)",
    "/_next/image",
    "/favicon.ico"
  ],
  ignoredRoutes: [
    "/api/auth/youtube",
    "/_next/static/(.*)",
    "/_next/image",
    "/favicon.ico"
  ]
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};