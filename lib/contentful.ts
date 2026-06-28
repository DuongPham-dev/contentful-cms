import { createClient } from 'contentful';

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
  throw new Error(
    'Missing Contentful credentials. Please add CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN to .env.local'
  );
}

export const contentfulClient = createClient({
  space: spaceId,
  accessToken: accessToken,
});
