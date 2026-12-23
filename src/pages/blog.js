/* eslint-disable react/forbid-component-props */
import { Grid, Column, ClickableTile, Layer, AspectRatio } from '@carbon/react';
import { LogoMedium } from '@carbon/react/icons';
import Layout from '../components/Layout';
import fs from 'fs';
import matter from 'gray-matter';
import Link from 'next/link';
import cx from 'classnames';
import { postFiles } from '../utils/mdxUtils';
import Translator from '../components/Translator';
import NewsletterForm from '../components/Newsletter';

import { useState, useEffect } from 'react';

const postTiles = ['one-tile', 'two-tile', 'three-tile', 'four-tile'];
const mediumTiles = ['four-tile', 'three-tile', 'one-tile', 'two-tile'];

const decodeHtmlEntities = (str) => {
  const entities = {
    '&lt;': '<',
    '&gt;': '>',
    '&amp;': '&',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
  };

  return str.replace(
    /&(?:lt|gt|amp|quot|#39|apos);/g,
    (match) => entities[match]
  );
};

const useGetMediumPosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await fetch(
          'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@josefinanoemi4'
        ).then((res) => res.json());
        setPosts(
          result.items.map((item) => ({
            ...item,
            title: decodeHtmlEntities(item.title),
          }))
        );
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, []);

  /*
  posts = [{
    author: '',
    categories: [],
    link: '',
    pubDate: '',
    thumbnail: '',
    title: ''
  }]
  */

  return posts;
};

export default function BlogIndex({ posts }) {
  const mediumPosts = useGetMediumPosts();

  useEffect(() => {
    // The Medium grid can push the form below the initial hash position.
    if (mediumPosts.length && window.location.hash === '#subscription') {
      document.getElementById('subscription')?.scrollIntoView();
    }
  }, [mediumPosts.length]);

  return (
    <Layout>
      <div className="section-content">
        <Translator>
          <div className="center-content">
            <h1>👋🏽 Welcome </h1>
            <p>
              I don't write public blog posts often enough, most of my writing
              is my own journaling. My life is very busy being the sole
              homeowner maintaining my household and caring for all the
              aforementioned animals in my bio. When I'm not working or doing
              the latter, it's important for me to find time to take care of
              myself (through my various aforementioned hobbies) for both my
              mental and physical health, which inevitably leaves very little
              time for maintaining this website or blogging.
            </p>

            <p>
              All of you software engineers out there might recognize this
              website for what it is, my portfolio. For those of you who aren't
              familiar with developer portfolios, it's what we share with jobs
              when we're on the job hunt (not that I'm looking, Logan, in case
              you're seeing this). Much like an artist's or designer's
              portfolio, developer portfolios showcase the work we've done
              through out our careers and who we are. Typically, if you're a
              front end engineer, you also build your own portfolio. Yes, that's
              right, ya girl built this website. This code was written and
              developed by my own 10 fingers, and I'm not even gonna lie, I
              often neglect my code here.
            </p>

            <p>
              Anyway, I have a lot to say about a lot of things, ranging from my
              personal life — dogs, life, relationships — to my professional
              life as a web developer, and it is my wish to share it with y'all.
              Whatever I write, including my{' '}
              <Link href="https://medium.com/@josefinanoemi4">Medium</Link>{' '}
              posts, will be listed here. I hope you enjoy reading my words, and
              always feel free to share your thoughts on anything I write.{' '}
              <strong>
                I would love to hear what you think or if anything spoke to you!
              </strong>
            </p>
          </div>
          <div className="center-content">
            <h1>👋🏽 Bienvenido</h1>
            <p>
              No escribo en mi blog tan seguido como me gustaría, ya que la
              mayoría de lo que escribo se queda en mi diario personal. Mi vida
              suele ser bastante ocupada, pues soy la única responsable del
              mantenimiento de mi casa y del cuidado de todos los animales que
              mencioné en mi biografía. Cuando no estoy trabajando o atendiendo
              esas responsabilidades, para mí es importante dedicar tiempo a
              cuidarme y disfrutar de los pasatiempos que mencioné
              anteriormente, tanto por mi salud mental como por mi salud física.
              Todo esto inevitablemente me deja muy poco tiempo para actualizar
              este sitio web o escribir en el blog.
            </p>
            <p>
              Quienes se dedican al desarrollo de software seguramente ya se
              dieron cuenta de que este sitio web es, en realidad, mi
              portafolio. Para quienes no están familiarizados con los
              portafolios de desarrolladores, son lo que compartimos con las
              empresas cuando estamos buscando trabajo (no es que esté buscando
              trabajo, Logan, por si estás leyendo esto). Al igual que el
              portafolio de un artista o diseñador, el de un desarrollador sirve
              para mostrar quiénes somos y el trabajo que hemos hecho a lo largo
              de nuestra carrera. Por lo general, quienes nos dedicamos al
              desarrollo front-end también programamos nuestro propio
              portafolio. Y sí, así es, yo hice este sitio. Todo este código
              salió de mis propios diez deditos y de mi cerebro, y no les voy a
              mentir, muchas veces tengo bastante abandonado el código de esta
              página.
            </p>
            <p>
              En fin, tengo mucho que decir sobre muchas cosas, desde mi vida
              personal — los perros, la vida en general y las relaciones — hasta
              mi vida profesional como desarrolladora web, y me gustaría
              compartir con ustedes. Todo lo que escriba, incluyendo mis
              publicaciones en{' '}
              <Link href="https://medium.com/@josefinanoemi4">Medium</Link>, lo
              compartiré por aquí. Espero que disfruten leer mis palabras, y
              nunca duden en compartir conmigo lo que piensan sobre cualquier
              cosa que escriba.{' '}
              <strong>
                ¡Me encantaría saber qué opinan o si algo de lo que escribí
                resonó con ustedes!
              </strong>
            </p>
          </div>
        </Translator>
      </div>

      <Layer style={{ paddingTop: '3rem' }}>
        <div className="center-content">
          <Translator>
            <h2>Self published posts</h2>
            <h2>Publicaciones independientes</h2>
          </Translator>
        </div>
        <Grid>
          {posts
            .filter((post) => post.data.hidden !== true)
            .map((post, i) => (
              <Column lg={8} md={4} sm={4} key={post.slug}>
                <Link
                  as={`/blog/${post.slug}`}
                  href={`/blog/[slug]`}
                  className="blog-post-link"
                  passHref
                >
                  <ClickableTile
                    className={cx(
                      'portfolio-tile',
                      postTiles[i % postTiles.length]
                    )}
                  >
                    <AspectRatio ratio="16x9">
                      <h4>
                        <Translator>
                          {post.data.title}
                          {post.data.spanishTitle}
                        </Translator>
                      </h4>
                      <p className="blog-post-description">
                        <Translator>
                          {post.data.description}
                          {post.data.spanishDescription}
                        </Translator>
                      </p>
                      <p className="blog-post-date">
                        <Translator>
                          {post.data.date}
                          {post.data.spanishDate}
                        </Translator>
                      </p>
                    </AspectRatio>
                  </ClickableTile>
                </Link>
              </Column>
            ))}
        </Grid>
      </Layer>
      <Layer style={{ paddingTop: '3rem' }}>
        <div className="center-content">
          <Translator>
            <h2>Medium posts</h2>
            <h2>Publicaciones en Medium</h2>
          </Translator>
        </div>
        <Grid>
          {mediumPosts.map((post, i) => (
            <Column lg={8} md={4} sm={4} key={post.pubDate}>
              <ClickableTile
                href={post.link}
                target="_blank"
                renderIcon={LogoMedium}
                className={cx(
                  'portfolio-tile',
                  mediumTiles[i % mediumTiles.length]
                )}
              >
                <AspectRatio ratio="16x9">
                  <h4>{post.title}</h4>
                </AspectRatio>
              </ClickableTile>
            </Column>
          ))}
        </Grid>
      </Layer>

      <section className="homepage-section">
        <div className="section-content" id="subscription">
          <div className="center-content">
            <Translator>
              <div>
                <h3>Subscribe to my posts</h3>
                <NewsletterForm locale="en" />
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
                <NewsletterForm locale="es" />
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

export function getStaticProps() {
  const posts = postFiles.map(({ slug, filePath }) => {
    const source = fs.readFileSync(filePath);
    const { content, data } = matter(source);

    return {
      content,
      data,
      slug,
    };
  });

  posts.sort((a, b) =>
    (b.data.publishedOn || '').localeCompare(a.data.publishedOn || '')
  );

  return { props: { posts } };
}
