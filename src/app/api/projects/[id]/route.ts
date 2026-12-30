import { NextResponse, type NextRequest } from "next/server";
import { eq, and, ne } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { projectInputSchema } from "@/features/projects/schema";
import { getSession } from "@/lib/session";

type Context = { params: Promise<{id: string}>};

function parseId(value: string){
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id:null;
}

export async function PUT(request: NextRequest, {params}: Context){
  const seesion = await getSession();
  if(!seesion){
    return NextResponse.json({error: 'Unauthorizes'}, {status: 401});
  }

  const id = parseId((await params).id);
  if (id === null) {
    return NextResponse.json({error: 'Invalid id'}, {status: 400})
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({error: 'Ivalid JSON'}, {status: 400})
  }

  const parsed= projectInputSchema.safeParse(body);
  if(!parsed.success){
    return NextResponse.json(
      {
        error: 'Invalid data',
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      },
      {status: 400},
    );
  }

  const [current] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);

  if (!current) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const taken = await db 
    .select({id: projects.id})
    .from(projects)
    .where(and(eq(projects.slug, parsed.data.slug), ne(projects.id, id)))
    .limit(1);
  if (taken.length > 0) {
    return NextResponse.json({error: 'Slug already exists'}, {status: 409});
  }
  
  const [updated] = await db
    .update(projects)
    .set(parsed.data)
    .where(eq(projects.id, id))
    .returning({id: projects.id, slug: projects.slug});

  if (!updated){
    return NextResponse.json({error: 'Not found'}, {status: 404})
  }

  return NextResponse.json({data: updated})
}

export async function DELETE(_request: NextRequest, {params}: Context){
  const session = await getSession();
  if(!session) {
    return NextResponse.json({error: 'Unauthorized'}, {status: 401})
  }

  const id = parseId((await params).id);
  if(id === null){
    return NextResponse.json({error: 'Invalid id'}, {status: 40})
  }

  const [deleted] = await db
    .delete(projects)
    .where(eq(projects.id, id))
    .returning({id: projects.id});

  if (!deleted) {
    return NextResponse.json({error: 'Not found'}, {status: 404})
  }

  return new NextResponse(null, {status: 204})

}













