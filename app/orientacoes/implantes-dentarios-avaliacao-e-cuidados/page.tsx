import { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/avs-data';
import { createMetadata } from '@/lib/seo';
import { BlogArticle } from '@/components/blog/BlogArticle';

const post = BLOG_POSTS.find((entry) => entry.slug === 'implantes-dentarios-avaliacao-e-cuidados')!;

export const metadata: Metadata = createMetadata({
  title: post.title + ' | Orientações odontológicas',
  description: post.excerpt,
  pathname: '/orientacoes/implantes-dentarios-avaliacao-e-cuidados/',
  image: post.leadImage,
});

export default function Page() {
  return <BlogArticle post={post} />;
}
