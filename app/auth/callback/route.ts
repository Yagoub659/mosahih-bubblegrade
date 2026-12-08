import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Supabase sends the teacher here after they click the confirmation link in their email.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  if (code) {
    const { error } = await createClient().auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/tests`);
  }
  return NextResponse.redirect(`${origin}/login`);
}
