/* eslint-disable react/forbid-dom-props */
import Layout from '../../components/Layout';
import Head from 'next/head';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemote } from 'next-mdx-remote';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import { postFilePaths, POSTS_PATH } from '../../utils/mdxUtils';
import PostBackClick from '../../components/PostBackClick';
import Image from '../../components/markdown/Image';
import rehypeImgSize from 'rehype-img-size';
import Translator from '../../components/Translator';
import NewsletterForm from '../../components/Newsletter';
import English from '../../components/markdown/English';
import Spanish from '../../components/markdown/Spanish';
import Carousel from '../../components/markdown/Carousel';
import {
  Grid,
  Column,
  Link,
  OrderedList,
  UnorderedList,
  ListItem,
} from '@carbon/react';

const components = {
  img: Image,
  Carousel,
  Translator,
  English,
  Spanish,
  ul: UnorderedList,
  ol: OrderedList,
  a: Link,
  Grid,
  Column,
  li: ListItem,
  h3: ({ children }) => {
    return (
      <h3
        style={{
          fontWeight: '600',
          marginTop: '2rem',
          marginBottom: '-1.5rem',
          fontSize: '1.25rem',
        }}
      >
        {children}
      </h3>
    );
  },
};

export default function PostPage({ source, frontMatter }) {
  return (
    <Layout>
      <Head>
        <title>{frontMatter.title}</title>
      </Head>
      <div className="section-content">
        <div className="center-content" style={{ paddingBottom: '10rem' }}>
          <PostBackClick />
          <Translator>
            <>
              <h1 style={{ fontSize: '4rem', fontWeight: '800' }}>
                {frontMatter.title}
              </h1>
              <p>{frontMatter.date}</p>
            </>
            <>
              <h1 style={{ fontSize: '4rem', fontWeight: '800' }}>
                {frontMatter.spanishTitle}
              </h1>
              <p>{frontMatter.spanishDate}</p>
            </>
          </Translator>
          <MDXRemote {...source} components={components} />
        </div>
      </div>
      <section className="homepage-section">
        <div className="section-content" id="subscription">
          <div className="center-content">
            <Translator>
              <div>
                <h3>Subscribe to my posts</h3>
                <NewsletterForm mode="subscribe" locale="en" />
                <p>
                  <strong>Your privacy matters to me.</strong> Your email
                  address is collected solely to manage your subscription and
                  deliver my newsletter.
                </p>
                <p>
                  I don't track email opens, individual engagement, or which
                  articles you read. Subscription management is automated so
                  that I don't need to view individual subscriber identities.
                  Your information is never publicly displayed, sold, or shared
                  for advertising purposes. I use Google to manage and deliver
                  subscriptions, and Cloudflare to protect my forms from
                  automated abuse.
                </p>
                <p>
                  You are free to unsubscribe at any time, without explanation.
                  &lt;3
                </p>
              </div>
              <div>
                <h3>Suscribete a mi blog</h3>
                <NewsletterForm mode="subscribe" locale="es" />
                <p>
                  <strong>Tu privacidad me importa.</strong> Tu correo
                  electrónico se solicita únicamente para administrar tu
                  suscripción y enviarte mi boletín.
                </p>
                <p>
                  No registro si abres mis correos, cómo interactúas con ellos
                  ni cuales artículos lees. La administración de las
                  suscripciones está automatizada, así que ni siquiera necesito
                  saber quién está suscrito. Tu información nunca se hace
                  pública, ni se vende, ni se comparte con fines publicitarios.
                  Utilizo Google para procesar las suscripciones y enviar mi
                  boletín, y Cloudflare para proteger mis formularios contra el
                  abuso de bots.
                </p>
                <p>
                  Puedes cancelar tu suscripción cuando quieras, sin tener que
                  dar explicaciones. &lt;3
                </p>
              </div>
            </Translator>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps = async ({ params }) => {
  const postFilePath = path.join(POSTS_PATH, params.slug, `${params.slug}.mdx`);
  const source = fs.readFileSync(postFilePath);

  const { content, data } = matter(source);

  const mdxSource = await serialize(content, {
    // Optionally pass remark/rehype plugins
    mdxOptions: {
      remarkPlugins: [],
      rehypePlugins: [[rehypeImgSize, { dir: 'public' }]],
    },
    scope: data,
  });

  return {
    props: {
      source: mdxSource,
      frontMatter: data,
    },
  };
};

export const getStaticPaths = async () => {
  const paths = postFilePaths
    // Remove file extensions for page paths
    .map((path) => path.replace(/\.mdx?$/, ''))
    // Map the path into the static paths object required by Next.js
    .map((slug) => ({ params: { slug } }));

  return {
    paths,
    fallback: false,
  };
};
