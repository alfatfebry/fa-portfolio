import { NextResponse, type NextRequest } from "next/server";
import { resolveLocale } from "@/lib/locale";
import { gerProjects } from "@/features/projects/queries";


export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest){
  const locale = resolveLocale(request.nextUrl.searchParams.get('locale'));
  const data = await gerProjects(locale);
  
  return NextResponse.json({ locale, data });

}