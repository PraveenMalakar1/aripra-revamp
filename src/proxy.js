import { NextResponse } from 'next/server';
import { REGION_COOKIE, consentRegion } from './app/_shared/consentRegion';

// Cookie banner by country (founders, 2026-12-21): US visitors are tracked from
// the first visit with no banner; everyone else is asked (Accept / Reject).
// The list is in consentRegion.js. Cloudflare (in front of the live site) tells
// us the country in the `cf-ipcountry` header; this leaves it for the page in
// a small cookie, read by the consent script in the page head (consent.js),
// so the pages themselves stay static. No header (staging on its raw IP,
// localhost) = asked, the safe side.
export function proxy(request) {
  let country = request.headers.get('cf-ipcountry');
  // localhost only: ?country=IN / ?country=GB to try both versions
  if (process.env.NODE_ENV === 'development') country = request.nextUrl.searchParams.get('country') || country;

  const region = consentRegion(country);
  const res = NextResponse.next();
  res.cookies.set(REGION_COOKIE, region, { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' });
  res.headers.set('x-aripra-region', region); // to check the setup from outside
  return res;
}

// pages only: not Next's own files, images or anything with a file extension
export const config = {
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
