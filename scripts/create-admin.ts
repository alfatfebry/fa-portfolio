import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

async function main() {
  process.env.ALLOW_SIGNUP = 'true';

  const { auth } = await import('../src/lib/auth');
  const { db } = await import('../src/db');
  const { user } = await import('../src/db/auth-schema');

  const existing = await db.select({ id: user.id }).from(user).limit(1);
  if (existing.length > 0) {
    console.log('An admin already exists. Aborting.');
    return;
  }

  const rl = createInterface({ input: stdin, output: stdout });
  const email = (await rl.question('Admin email: ')).trim();
  const password = await rl.question('Admin password (min 8 chars): ');
  rl.close();

  await auth.api.signUpEmail({ body: { name: 'Admin', email, password } });
  console.log('Admin created.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});