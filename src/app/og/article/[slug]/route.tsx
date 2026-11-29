import { getArticleOg } from '@/lib/og/content';
import { createOgImage } from '@/lib/og/render';

export const runtime = 'nodejs';

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const article = getArticleOg(slug);

  if (!article) {
    return new Response('Not found', { status: 404 });
  }

  return createOgImage(article);
}
