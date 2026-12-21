import Layout from '../components/Layout';
import Translator from '../components/Translator';

export default function Custom404() {
  return (
    <Layout>
      <section id="contact" className="homepage-section">
        <div className="section-content">
          <div className="center-content">
            <Translator>
              <h1>
                oops, look like this page does not exist! sorry xoxo josefina
              </h1>
              <h1>
                upsi, parece que esta página no existe. lo siento xoxox josefina
              </h1>
            </Translator>
          </div>
        </div>
      </section>
    </Layout>
  );
}
