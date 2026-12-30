import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { getSession } from "@/lib/session";
import { projectInputSchema } from "@/features/projects/schema";
import { NextResponse, type NextRequest } from "next/server";



export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest){
  const session = await getSession();

  if(!session){
    return NextResponse.json({error: 'Unauthorize'}, {status: 401});
  }

  let body: unknown;
  try{
    body = await request.json();
  }catch{
    return NextResponse.json({error: 'invalid json'}, {status: 400})
  }

  const parsed = projectInputSchema.safeParse(body);
  if(!parsed.success){
    return NextResponse.json({
      error: 'invalid data',
      issues: parsed.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }))
    }, {status: 400},)
  }
  
  const existing = await db
    .select({id: projects.id})
    .from(projects)
    .where(eq(projects.slug, parsed.data.slug))
    .limit(1);

    if(existing.length > 0){
      return NextResponse.json({error: 'Slug already exists'}, {status: 409})
    }

    const [created] = await db 
      .insert(projects)
      .values(parsed.data)
      .returning({id: projects.id, slug: projects.slug})

  return NextResponse.json({ data: created }, {status: 201});

}