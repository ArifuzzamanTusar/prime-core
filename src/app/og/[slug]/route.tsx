import { createOgImage } from '@/lib/og/render';
import { getPageOg } from '@/lib/og/content';

export const runtime = 'nodejs';

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const page = getPageOg(slug);

  if (!page) {
    return new Response('Not found', { status: 404 });
  }

  return createOgImage(page);
}
