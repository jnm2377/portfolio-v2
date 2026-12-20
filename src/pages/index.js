import Layout from '../components/Layout';
import Typewriter from '../components/Typewriter';
import { useThemePreference } from '../components/ThemePreference';
import { useLanguagePreference } from '../components/LanguagePreference';
import cx from 'classnames';
import {
  TextArea,
  FormGroup,
  TextInput,
  Stack,
  Button,
  Layer,
  ClickableTile,
  Link,
  AspectRatio,
  Grid,
  Column,
} from '@carbon/react';
import {
  LogoGithub,
  LogoInstagram,
  LogoMedium,
  LogoTwitter,
  LogoLinkedin,
} from '@carbon/react/icons';
import Translator from '../components/Translator';

export default function Home() {
  const { theme } = useThemePreference();
  const { spanish } = useLanguagePreference();

  const landingClassNames = cx('landing-page', {
    ['dark-landing']: theme === 'g100',
  });

  return (
    <>
      <div className={landingClassNames} id="hello">
        <Typewriter />
      </div>
      <Layout home>
        <div className="main-content">
          <Translator>
            <section id="about" className="homepage-section">
              <div className="section-content">
                <div className="center-content">
                  <h3>
                    Hi, hello! I'm Josefina Mancilla, a front end developer from
                    Austin, Texas.
                  </h3>

                  <p>
                    My interest in web development stemmed from my previous
                    career in multimedia journalism, where I started out
                    creating visual content, writing and designing. Through
                    that, I realized I wanted to do more than just create
                    content for the web, I wanted to be able to build those
                    beautiful websites and experiences. So I learned to do just
                    that, and I've loved it every moment ever since. Well,
                    mostly every moment. I think it's safe to say we all have
                    those moments when we just wanna chuck our computer at the
                    wall or smash our head into our keyboard haha.
                  </p>

                  <p>
                    I am a proud Latina and first generation American (my mom is
                    from Mexico City and my dad is from Guatemala City). Spanish
                    is my native language and I love being able to speak it with
                    friends, family and especially at work if the opportunity
                    arises. Growing up the daughter of immigrants in America, I
                    am passionate about supporting underrepresented groups and
                    fostering diversity.
                  </p>
                  <p>
                    In my free time, I foster and rescue animals. I discovered
                    this passion of mine in 2022 when I took in my first
                    fosters, one of whom is my dog, Papas, and I have stuck with
                    it ever since. Over the last 4 years I have fostered over 50
                    dogs and some cats. It takes a tremendous amount of work, my
                    home is often chaotic, but it is very fulfilling. One of the
                    things that brings me the most joy in life is getting to
                    witness the journey of a scared, neglected or abandoned
                    animal learning to be loved and safe. It is an honor getting
                    to be the person who teaches them to trust humans again and
                    to be loved so fiercely and unconditionally in return. I am
                    constantly amazed at the resiliency of all of my foster
                    pets.
                  </p>

                  <p>
                    I also enjoy making art. I have been drawing and painting
                    since I was a young girl. It's one of my fondest memories
                    with my grandpa, who gave me drawing lessons in my early
                    youth. Being an artist is a big part of why I got into
                    multimedia journalism and eventually software development,
                    and it continues to help my creativy when it comes to my
                    work.
                  </p>

                  <p>
                    My other passions in life include: my dogs (Gunny, Papas and
                    Toto), my cats (Gatito, Mama and Old Lady), rock climbing,
                    road cycling, weighlifting, hiking, camping, DIY projects,
                    home renovations, reading, writing, traveling and binging
                    Netflix shows on a Friday night (or really any night).
                  </p>
                </div>
              </div>
            </section>
            <section id="about" className="homepage-section">
              <div className="section-content">
                <div className="center-content">
                  <h3>
                    Hola, hola! Soy Josefina Mancilla, una programadora de
                    Austin, Texas.
                  </h3>

                  <p>
                    Mi interés por la programación surgió de mi carrera anterior
                    en periodismo y multimedia donde empecé creando contenidos
                    visuales, escribiendo y diseñando para la red. A través de
                    eso me di cuenta de que quería hacer algo más que crear
                    contenido, quería poder desarrollar esos hermosos sitios web
                    y experiencias. Así que aprendí a hacer precisamente eso, y
                    me ha encantado cada momento desde entonces. Bueno..., casi
                    cada momento. Creo que todos tenemos esos momentos en los
                    que queremos tirar nuestra computadora contra la pared o
                    rompernos la cabeza contra el teclado.
                  </p>

                  <p>
                    Soy orgullosa de ser Latina y Americana de primera
                    generación (mi mamá es de CDMX y mi papá es de la Ciudad de
                    Guatemala). Español es mi primer idioma y me encanta
                    hablarlo con mis amigos, familia, y especialmente en el
                    trabajo si tengo la oportunitdad. Como hija de inmigrantes
                    en Estados Unidos, me apasiona apoyar a los grupos menos
                    representados y fomentar la diversidad.
                  </p>

                  <p>
                    En mi tiempo libre me dedico al rescate de animales y a
                    brindarles un hogar temporal. Descubrí esta pasión en 2022,
                    cuando recibí a mis primeros perritos en acogida, entre
                    ellos Papas, quien terminó siendo mi perro. Desde entonces,
                    no he dejado de hacerlo. En los últimos cuatro años he
                    brindado un hogar temporal a más de 50 perros y a varios
                    gatos. Es una labor que requiere muchísimo trabajo y que
                    muchas veces convierte mi casa en un caos, pero también es
                    sumamente gratificante. Una de las cosas que más alegría me
                    da en la vida es ser testigo de la transformación de un
                    animal asustado, descuidado o abandonado, que poco a poco
                    aprende lo que significa sentirse querido y estar a salvo.
                    Para mí es un honor ser la persona que les enseña a confiar
                    de nuevo en los seres humanos y recibir, a cambio, un amor
                    tan inmenso e incondicional. Nunca deja de sorprenderme la
                    resiliencia de cada uno de los animales que pasan por mi
                    hogar.
                  </p>

                  <p>
                    También me encanta hacer arte. Llevo dibujando y pintando
                    desde que era niña. Es uno de mis recuerdos favoritos con mi
                    abuelo, quien me enseñó a dibujar. Mi identidad artistica es
                    una de las principales razones por las que me dediqué al
                    periodismo multimedia y eventualmente a la ingenieria de
                    software. Hasta el día de hoy, el arte sigue siendo una
                    fuente de creatividad en mi trabajo.
                  </p>

                  <p>
                    Mis otras pasiones en la vida incluyen: mis perros (Gunny,
                    Papas y Toto), mis gatos (Gatito, Mamá y Viejita) la
                    escalada, hiking, hacer pesas, proyectos DIY, renovaciones
                    de casa, leer, escribir, viajar y ver Netflix por muchas
                    horas a la vez.
                  </p>
                </div>
              </div>
            </section>
          </Translator>

          <section id="work" className="homepage-section">
            <div className="section-content">
              <Translator>
                <div className="center-content">
                  <h3>Latest work</h3>
                  <p>
                    For the past several years I've been working in the
                    e-commerce space for H-E-B, a Texas-based grocery store.
                    I've had the opportunity to work on several features for
                    their website, including the cart and checkout, savings and
                    coupons, meals and recipes, shopping lists and the global
                    navigation infrastructure. Aside from front end engineering
                    responsibilities, I've had the opportunity to help improve
                    our accessibility, as well as work closely with design and
                    research. I believe engineers can have as much of an impact
                    in the design and research process. Truly, some of our best
                    work has come from that close collaboration across
                    disciplines, and I love being part of that process.
                  </p>
                  <p>
                    Before joining H-E-B in 2022, I worked for four years in
                    open source development on IBM's Carbon Design System. Below
                    are some of the projects that I've had the opportunity to
                    help develop through out my career.
                  </p>
                </div>
                <div className="center-content">
                  <h3>Trabajos recientes</h3>
                  <p>
                    Durante los últimos años he trabajado en el área de comercio
                    electrónico de H-E-B, una cadena de supermercados originaria
                    de Texas. He tenido la oportunidad de trabajar en diversas
                    funcionalidades de su sitio web, entre ellas el carrito de
                    compras y el proceso de pago, las promociones y los cupones,
                    las comidas y recetas, las listas de compras y la
                    infraestructura de navegación general del sitio. Además de
                    mis responsabilidades como ingeniera de software
                    especializada en front-end, he tenido la oportunidad de
                    contribuir a mejorar la accesibilidad de nuestra plataforma,
                    así como de colaborar estrechamente con los equipos de
                    diseño e investigación. Creo que quienes nos dedicamos a la
                    ingeniería de software podemos tener un impacto igual de
                    significativo en los procesos de diseño e investigación. De
                    hecho, algunos de nuestros mejores resultados han surgido
                    precisamente de esa estrecha colaboración entre distintas
                    disciplinas, y me encanta ser parte de ese proceso.
                  </p>
                  <p>
                    Antes de incorporarme a H-E-B en 2022, trabajé durante
                    cuatro años en el desarrollo de código abierto en el sistema
                    de diseño Carbon de IBM. A continuación, comparto algunos de
                    los proyectos en los que he tenido la oportunidad de
                    desarrollar a lo largo de mi carrera.
                  </p>
                </div>
              </Translator>
              <Layer style={{ paddingTop: '2rem' }}>
                <Grid>
                  <Column lg={8} md={4} sm={4}>
                    <ClickableTile
                      href="https://www.heb.com"
                      className="portfolio-tile two-tile"
                    >
                      <AspectRatio ratio="16x9">
                        <h4>H-E-B</h4>
                      </AspectRatio>
                    </ClickableTile>
                  </Column>
                  <Column lg={8} md={4} sm={4}>
                    <ClickableTile
                      href="https://www.carbondesignsystem.com/"
                      className="portfolio-tile one-tile"
                    >
                      <AspectRatio ratio="16x9">
                        <h4>Carbon Design System</h4>
                      </AspectRatio>
                    </ClickableTile>
                  </Column>
                  <Column lg={8} md={4} sm={4}>
                    <ClickableTile
                      href="https://www.ibm.com/design/language/"
                      className="portfolio-tile three-tile"
                    >
                      <AspectRatio ratio="16x9">
                        <h4>IBM Design Language</h4>
                      </AspectRatio>
                    </ClickableTile>
                  </Column>
                  <Column lg={8} md={4} sm={4}>
                    <ClickableTile
                      href="https://www.ibm.com/design"
                      className="portfolio-tile four-tile"
                    >
                      <AspectRatio ratio="16x9">
                        <h4>IBM.com/design</h4>
                      </AspectRatio>
                    </ClickableTile>
                  </Column>
                </Grid>
              </Layer>
            </div>
          </section>
          <section id="contact" className="homepage-section">
            <div className="section-content">
              <div className="center-content">
                <Translator>
                  <>
                    <h3>Contact</h3>
                    <p>
                      Are you interested in working together? Shoot me an email
                      with the deets. I look forward to hearing from you!
                    </p>
                  </>
                  <>
                    <h3>Contacto</h3>
                    <p>
                      ¿Estás interesado en trabajar juntos? Envíame un correo
                      electrónico con los detalles. ¡Espero escuchar de ti!
                    </p>
                  </>
                </Translator>
                <p className="social-icons">
                  <Link href="https://github.com/jnm2377">
                    <LogoGithub size={20} />
                  </Link>
                  <Link href="https://www.linkedin.com/in/josefinamancilla/">
                    <LogoLinkedin size={20} />
                  </Link>
                  <Link href="https://twitter.com/brosefina_nm">
                    <LogoTwitter size={20} />
                  </Link>
                  <Link href="https://www.instagram.com/mankilla_art/">
                    <LogoInstagram size={20} />
                  </Link>
                  <Link href="https://medium.com/@josefinanoemi4">
                    <LogoMedium size={20} />
                  </Link>
                </p>

                <FormGroup legendText="" className="contact-form">
                  <Stack gap={7}>
                    <TextInput
                      id="one"
                      labelText={!spanish ? 'First name' : 'Nombre'}
                    />
                    <TextInput
                      id="two"
                      labelText={!spanish ? 'Last name' : 'Apellido'}
                    />
                    <TextInput id="three" labelText="Email" />
                    <TextArea
                      labelText={!spanish ? 'Tell me more' : 'Cuentame más'}
                    />
                    <Button disabled>{!spanish ? 'Submit' : 'Enviar'}</Button>
                  </Stack>
                </FormGroup>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
}
