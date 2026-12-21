'use client';

import { useEffect, useState } from 'react';

const API_URL =
  process.env.NEXT_PUBLIC_NEWSLETTER_API_URL;

export default function ManageNewsletter() {
  const [intent, setIntent] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.hash.slice(1)
    );

    const action = params.get('action');
    const token = params.get('token');
    const locale = params.get('locale') === 'es'
      ? 'es'
      : 'en';

    if (
      ['confirm', 'unsubscribe'].includes(action) &&
      token &&
      /^[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(token)
    ) {
      setIntent({ action, token, locale });
    }

    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p>Loading...</p>;
  }

  if (!intent) {
    return <p>This link is invalid.</p>;
  }

  const { action, token, locale } = intent;

  const isConfirm = action === 'confirm';

  const heading = locale === 'es'
    ? isConfirm
      ? 'Confirma tu suscripción'
      : 'Cancela tu suscripción'
    : isConfirm
      ? 'Confirm your subscription'
      : 'Unsubscribe';

  const button = locale === 'es'
    ? isConfirm
      ? 'Confirmar'
      : 'Cancelar suscripción'
    : isConfirm
      ? 'Confirm subscription'
      : 'Unsubscribe';

  return (
    <main>
      <h1>{heading}</h1>

      <form action={API_URL} method="POST">
        <input
          type="hidden"
          name="action"
          value={action}
        />

        <input
          type="hidden"
          name="token"
          value={token}
        />

        <input
          type="hidden"
          name="locale"
          value={locale}
        />

        <button type="submit">
          {button}
        </button>
      </form>
    </main>
  );
}