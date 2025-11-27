import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Protected routes
  const protectedPaths = [
    "/events/",      // /events/[id] এবং এর সাবপেজ
    "/manage-events",
    "/addproduct",
    "/dashboard",
  ];

  // Check if current path is protected
  const isProtected = protectedPaths.some((path) =>
    pathname.startsWith(path) && pathname !== "/events"
  );

  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/events/:path*",   // protects /events/[id] but not /events
    "/manage-events/:path*",
    "/addproduct/:path*",
    "/dashboard/:path*",
  ],
};
