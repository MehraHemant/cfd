import { SANITY_CACHE_TAG } from '@/sanity/lib/client';
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

/**
 * Called by a Sanity webhook whenever a document is published, changed or deleted.
 * Clears the cached Sanity content so the next visit to any page fetches it fresh.
 * Blog posts come from Cosmic and are fetched on every request, so they aren't involved.
 */
export async function POST(req) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 });
  }

  try {
    // Checks the signature Sanity adds with the webhook secret, and waits until the
    // published change is readable from the API before we refetch.
    const { isValidSignature, body } = await parseBody(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
    }

    // expire: 0 = the next request gets fresh content instead of the old cached copy.
    revalidateTag(SANITY_CACHE_TAG, { expire: 0 });
    return NextResponse.json({ revalidated: true, type: body?._type ?? null, now: Date.now() });
  } catch (error) {
    console.error('Sanity revalidate webhook failed', error);
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
