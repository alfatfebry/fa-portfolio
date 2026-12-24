import { NextResponse, type NextRequest } from "next/server";
import { resolveLocale } from "@/lib/locale";
import { getProjects } from "@/features/projects/queries";



export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest){
  const locale = resolveLocale(request.nextUrl.searchParams.get('locale'));
  const data = await getProjects(locale);
  
  return NextResponse.json({ locale, data });

}