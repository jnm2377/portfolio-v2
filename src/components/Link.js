import NextLink from 'next/link';

export function Link({ children, ...rest }) {
  return <NextLink {...rest}>{children}</NextLink>;
}
