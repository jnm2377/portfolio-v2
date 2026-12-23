'use client';

import { useState } from 'react';
import Turnstile from './Turnstile';
import { Stack, Form, TextInput, Button } from '@carbon/react';

const API_URL = process.env.NEXT_PUBLIC_NEWSLETTER_API_URL;
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const translations = {
  en: {
    email: 'Email address',
    subscribe: 'Subscribe',
    submitting: 'Submitting...',
    description:
      'If you like reading what I write and want to get notified when I share something new, add your email to my newsletter list. You can also follow me on ',
  },
  es: {
    email: 'Correo electrónico',
    subscribe: 'Suscribirme',
    submitting: 'Enviando...',
    description:
      'Si te gusta leer lo que escribo y quieres recibir una notificación cada vez que comparta algo nuevo, suscríbete a mi boletín con tu correo electrónico. También me puedes seguir en ',
  },
};

export default function NewsletterForm({ locale = 'en' }) {
  const language = locale === 'es' ? 'es' : 'en';
  const copy = translations[language];

  const emailId = `newsletter-subscribe-${language}`;

  const [email, setEmail] = useState('');
  const [challenge, setChallenge] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event) => {
    if (!API_URL || !challenge || submitting || !email.trim()) {
      event.preventDefault();
      return;
    }

    setSubmitting(true);
  };

  return (
    <Form
      className="contact-form"
      action={API_URL}
      method="POST"
      onSubmit={handleSubmit}>
      <Stack gap={7}>
        <p>
          {copy.description}
          <a href="https://medium.com/@josefinanoemi4">Medium.</a>
        </p>

        <TextInput
          labelText={copy.email}
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input type="hidden" name="action" value="subscribe" />
        <input type="hidden" name="locale" value={language} />
        <input type="hidden" name="challenge" value={challenge} />

        <Turnstile
          siteKey={SITE_KEY}
          locale={language}
          onTokenChange={setChallenge}
        />

        <Button
          type="submit"
          disabled={
            !API_URL || !SITE_KEY || !challenge || submitting || !email.trim()
          }>
          {submitting ? copy.submitting : copy.subscribe}
        </Button>
      </Stack>
    </Form>
  );
}
