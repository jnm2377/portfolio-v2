import fs from 'fs';
import path from 'path';

const postsPath = path.join(process.cwd(), 'src', 'posts');

export const postFiles = fs
  .readdirSync(postsPath, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap(({ name }) => {
    const directory = path.join(postsPath, name);
    return fs
      .readdirSync(directory)
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => {
        const filePath = path.join(directory, file);
        const slug = path.basename(file, '.mdx');
        return { slug, filePath };
      });
  });
