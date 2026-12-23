import NextImage from 'next/image';
import { useThemePreference } from '../ThemePreference';

// Single-pixel GIFs matching the lilac and navy image placeholders.
const blurDataURLs = {
  g10: 'data:image/gif;base64,R0lGODlhAQABAPAAAN6t+v///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==',
  g100: 'data:image/gif;base64,R0lGODlhAQABAPAAAAMXQv///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==',
};

const Image = ({ src, alt, height, width }) => {
  const { theme } = useThemePreference();

  return (
    <NextImage
      src={src}
      alt={alt}
      height={height}
      width={width}
      layout="responsive"
      placeholder="blur"
      blurDataURL={blurDataURLs[theme]}
    />
  );
};

export default Image;
