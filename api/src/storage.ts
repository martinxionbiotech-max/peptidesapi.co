import { AwsClient } from 'aws4fetch';

export function r2Configured(): boolean {
  return Boolean(
    process.env.R2_ACCOUNT_ID &&
      process.env.R2_BUCKET &&
      process.env.R2_ACCESS_KEY_ID &&
      process.env.R2_SECRET_ACCESS_KEY,
  );
}

export async function presignR2(method: 'GET' | 'PUT', key: string, expiresSeconds = 600): Promise<string> {
  if (!r2Configured()) throw new Error('R2_NOT_CONFIGURED');
  const client = new AwsClient({
    accessKeyId: process.env.R2_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY as string,
    service: 's3',
    region: 'auto',
  });
  const url = new URL(
    `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${process.env.R2_BUCKET}/${key.replace(/^\/+/, '')}`,
  );
  url.searchParams.set('X-Amz-Expires', String(Math.min(Math.max(expiresSeconds, 60), 3600)));
  const request = new Request(url.toString(), { method });
  const signed = await client.sign(request, { aws: { signQuery: true } });
  return signed.url;
}

export function safeDocumentKey(id: string, filename: string): string {
  const base = filename.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'document';
  return `documents/${id}/${Date.now()}-${base}`;
}
