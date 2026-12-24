import { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/avs-data';
import { createMetadata } from '@/lib/seo';
import { BlogArticle } from '@/components/blog/BlogArticle';

const post = BLOG_POSTS.find((entry) => entry.slug === 'atendimento-odontologico-domiciliar-como-se-preparar')!;

export const metadata: Metadata = createMetadata({
  title: post.title + ' | Orientações odontológicas',
  description: post.excerpt,
  pathname: '/orientacoes/atendimento-odontologico-domiciliar-como-se-preparar/',
  image: post.leadImage,
});

export default function Page() {
  return <BlogArticle post={post} />;
}
