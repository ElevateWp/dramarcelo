import { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/avs-data';
import { createMetadata } from '@/lib/seo';
import { BlogArticle } from '@/components/blog/BlogArticle';

const post = BLOG_POSTS.find((entry) => entry.slug === 'higiene-bucal-no-dia-a-dia')!;

export const metadata: Metadata = createMetadata({
  title: post.title + ' | Orientações odontológicas',
  description: post.excerpt,
  pathname: '/orientacoes/higiene-bucal-no-dia-a-dia/',
  image: post.leadImage,
});

export default function Page() {
  return <BlogArticle post={post} />;
}
