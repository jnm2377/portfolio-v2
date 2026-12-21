'use client';

import { useEffect, useState, useRef } from 'react';
import { Stack, Button } from '@carbon/react';
import Layout from '../../components/Layout';

const API_URL = process.env.NEXT_PUBLIC_NEWSLETTER_API_URL;

export default function ManageNewsletter() {
  const [intent, setIntent] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const formRef = useRef(null);
  const hasSubmitted = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));

    const action = params.get('action');
    const token = params.get('token');
    const locale = params.get('locale') === 'es' ? 'es' : 'en';

    if (
      ['confirm', 'unsubscribe'].includes(action) &&
      token &&
      /^[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(token)
    ) {
      setIntent({ action, token, locale });
    }

    setLoaded(true);
  }, []);

  // Automatically submit the form if the action is 'confirm' and the form hasn't been submitted yet
  useEffect(() => {
    if (
      intent?.action === 'confirm' &&
      formRef.current &&
      !hasSubmitted.current &&
      API_URL
    ) {
      hasSubmitted.current = true;
      formRef.current.submit();
    }
  }, [intent]);

  if (!loaded) {
    return <p>Loading...</p>;
  }

  if (!intent) {
    return <p>This link is invalid.</p>;
  }

  const { action, token, locale } = intent;

  const isConfirm = action === 'confirm';

  const translations = {
    en: {
      confirm: {
        heading: 'Confirming your subscription... 🫶🏽',
      },
      unsubscribe: {
        heading: 'Unsubscribe 👋🏽',
        subtitle: 'No hard feelings. Thank you for having been here. ♡',
        button: 'Unsubscribe',
      },
    },
    es: {
      confirm: {
        heading: 'Confirmando tu suscripción... 🫶🏽',
      },
      unsubscribe: {
        heading: 'Cancela tu suscripción 👋🏽',
        subtitle: 'No hay resentimientos. Gracias por haber estado aquí. ♡',
        button: 'Cancelar suscripción',
      },
    },
  };

  const { heading, button, subtitle } =
    translations[locale === 'es' ? 'es' : 'en'][action];

  return (
    <Layout>
      <Stack gap={7} className="center-content">
        <h1>{heading}</h1>
        {!isConfirm && <p>{subtitle}</p>}
        <form ref={formRef} action={API_URL} method="POST">
          <input type="hidden" name="action" value={action} />
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="locale" value={locale} />
          {!isConfirm && <Button type="submit">{button}</Button>}
        </form>
      </Stack>
    </Layout>
  );
}
