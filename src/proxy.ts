import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/*
  Proxy (v Next.js 16 nahradil Middleware — funkcia je rovnaká).

  Robí dve veci:
   1. Obnovuje Supabase session a zapisuje obnovené cookies do odpovede.
      Bez toho by sa používateľ náhodne odhlasoval.
   2. Optimistická ochrana /admin — neprihláseného presmeruje na login.

  DÔLEŽITÉ: toto NIE JE plnohodnotná autorizácia. Podľa Next.js docs sa
  proxy nemá používať ako jediná ochrana. Skutočné overenie role prebieha
  v admin layoute a v každom Server Action (Data Access Layer).
*/
const LOGIN_PATH = "/admin/prihlaseni";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Musí sa zavolať skoro — inak sa obnovený token nestihne zapísať do odpovede.
  const { data } = await supabase.auth.getClaims();
  const isSignedIn = Boolean(data?.claims);

  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginRoute = pathname === LOGIN_PATH;

  if (isAdminRoute && !isLoginRoute && !isSignedIn) {
    const url = request.nextUrl.clone();
    url.pathname = LOGIN_PATH;
    url.searchParams.set("odkial", pathname);
    return NextResponse.redirect(url);
  }

  if (isLoginRoute && isSignedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Odpovede s obnovenými auth cookies nesmie cachovať CDN.
  if (isAdminRoute) {
    response.headers.set("Cache-Control", "private, no-store");
  }

  return response;
}

export const config = {
  matcher: [
    /*
      Všetko okrem statických súborov a obrázkov — tie session nepotrebujú
      a zbytočne by spomaľovali každý request.
    */
    "/((?!_next/static|_next/image|favicon.ico|illustrations|photos|team|gallery|careers|brand|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
