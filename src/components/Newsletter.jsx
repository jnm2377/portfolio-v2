'use client';

import { useState } from 'react';
import Turnstile from './Turnstile';
import { Stack, FormGroup, TextInput, Button } from '@carbon/react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_NEWSLETTER_API_URL;

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const translations = {
  en: {
    email: 'Email address',
    subscribe: 'Subscribe',
    unsubscribe: 'Request unsubscribe link',
    submitting: 'Submitting...',
    subscribeDescription:
      'If you like reading what I write and want to get notified when I share something new, add your email to my newsletter list. You can also follow me on ',
    unsubscribeDescription:
      'Enter your email to request a private unsubscribe link.',
  },
  es: {
    email: 'Correo electrónico',
    subscribe: 'Suscribirme',
    unsubscribe: 'Solicitar enlace de cancelación',
    submitting: 'Enviando...',
    subscribeDescription:
      'Si te gusta leer lo que escribo y quieres recibir una notificación cada vez que comparta algo nuevo, suscríbete a mi boletín con tu correo electrónico. También me puedes seguir en ',
    unsubscribeDescription:
      'Ingresa tu correo para solicitar un enlace de cancelación.',
  },
};

export default function NewsletterForm({ mode = 'subscribe', locale = 'en' }) {
  const emailId = `newsletter-${mode}-${locale}`;
  const [email, setEmail] = useState('');
  const [challenge, setChallenge] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const language = locale === 'es' ? 'es' : 'en';
  const copy = translations[language];

  const isSubscribe = mode === 'subscribe';

  const action = isSubscribe ? 'subscribe' : 'unsubscribe-request';

  const handleSubmit = (event) => {
    if (!challenge || submitting) {
      event.preventDefault();
      return;
    }

    setSubmitting(true);
  };

  return (
    <FormGroup
      legendText=""
      className="contact-form"
      action={API_URL}
      method="POST"
      onSubmit={handleSubmit}>
      <Stack gap={7}>
        <p>
          {isSubscribe
            ? copy.subscribeDescription
            : copy.unsubscribeDescription}
          {isSubscribe && (
            <Link href="https://medium.com/@josefinanoemi4">Medium.</Link>
          )}
        </p>
        <TextInput
          labelText="Email"
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input type="hidden" name="action" value={action} />

        <input type="hidden" name="locale" value={language} />

        <input type="hidden" name="challenge" value={challenge} />

        <Turnstile
          siteKey={SITE_KEY}
          locale={language}
          onTokenChange={setChallenge}
        />
        <Button type="submit" disabled={!challenge || submitting || !email}>
          {submitting
            ? copy.submitting
            : isSubscribe
            ? copy.subscribe
            : copy.unsubscribe}{' '}
        </Button>
      </Stack>
    </FormGroup>
  );
}
