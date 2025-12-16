import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams, origin } = new URL(request.url)
    const domain = searchParams.get("domain");

    if (!domain) {
        return NextResponse.redirect(`${origin}/auth/auth-code-error?error=Provider domain is required`)
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithSSO({
        domain,
        options: {
            redirectTo: `${origin}/auth/callback`
        }
    });

    if (data?.url) {
        return NextResponse.redirect(data.url)
    }

    return NextResponse.redirect(`${origin}/auth/auth-code-error?error=${error?.message}`)
}