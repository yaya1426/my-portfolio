import { NextResponse, type NextRequest } from "next/server";
import { getWorkBySlug } from "@/data/work";

// With Cache Components the page shell streams with a 200 before notFound() runs,
// so unknown slugs are caught here to get a real 404 status.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (getWorkBySlug(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = {
  matcher: "/projects/:slug",
};
