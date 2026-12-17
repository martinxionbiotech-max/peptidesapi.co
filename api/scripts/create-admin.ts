import 'dotenv/config';
import { pool, query } from '../src/db.js';
import { hashPassword } from '../src/auth.js';

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password || password.length < 12) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) before running.');
  process.exit(1);
}

const rows = await query<{ id: string }>(
  `insert into users (email, password_hash, display_name)
   values ($1, $2, 'Platform administrator')
   on conflict (email) do update set password_hash = excluded.password_hash, is_active = true
   returning id`,
  [email, hashPassword(password)],
);

await query(
  `insert into user_roles (user_id, role_id)
   select $1, id from roles where code = 'admin'
   on conflict do nothing`,
  [rows[0].id],
);
console.log(`Admin user ready: ${email}`);
await pool.end();
