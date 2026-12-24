import { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/avs-data';
import { createMetadata } from '@/lib/seo';
import { BlogArticle } from '@/components/blog/BlogArticle';

const post = BLOG_POSTS.find((entry) => entry.slug === 'higiene-e-cuidados-com-aparelho-ortodontico')!;

export const metadata: Metadata = createMetadata({
  title: post.title + ' | Orientações odontológicas',
  description: post.excerpt,
  pathname: '/orientacoes/higiene-e-cuidados-com-aparelho-ortodontico/',
  image: post.leadImage,
});

export default function Page() {
  return <BlogArticle post={post} />;
}
