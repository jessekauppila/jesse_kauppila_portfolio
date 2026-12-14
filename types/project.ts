import type { RichTextContent } from '@graphcms/rich-text-types';

/**
 * Project categories
 */
export type Category = 'software' | 'fabrication' | 'art' | 'ai';

/**
 * Image item displayed in project galleries
 */
export type ImageItem = {
  src: string;
  srcSet?: string;
  thumb?: string; // Small rendition for the home page image strip
  width?: number; // Original pixel size, used to reserve layout space
  height?: number; // Resized renditions, e.g. "…800 800w, …1600 1600w"
  fileName?: string; // Hygraph file name, the key for order and alt text
  alt?: string; // What the image shows, where it has been written
  caption?: string;
  credit?: { text: string; href: string }; // Attribution for a licensed photo
};

/**
 * Project type used throughout the application
 *
 * description: Rich text content (JSON structure) that can include
 *              links, formatting, embedded PDFs, etc.
 * descriptionText: Plain text fallback if rich text isn't available
 */
export type Project = {
  slug: string;
  title: string;
  client?: string;
  scope?: string;
  year?: number;
  category: Category;
  description?: RichTextContent; // Rich text structure (from Hygraph)
  descriptionText?: string; // Plain text fallback
  images: ImageItem[];
};

/**
 * Image response from GraphQL
 */
export type GraphQLImage = {
  url: string;
  fileName: string;
  width?: number | null;
  height?: number | null;
  thumb?: string | null; // 320px-wide WebP
  small?: string | null; // 800px-wide WebP
  large?: string | null; // 1600px-wide WebP
};

/**
 * Rich text response from GraphQL
 *
 * raw: JSON structure that can be rendered with @graphcms/rich-text-react-renderer
 * text: Plain text version (no formatting, links, etc.)
 */
export type GraphQLRichText = {
  raw: RichTextContent;
  text: string;
};

/**
 * Project response from GraphQL
 * Matches the structure returned by the PROJECTS_QUERY
 */
export type GraphQLProject = {
  slug: string;
  title: string;
  client?: string | null;
  scope?: string | null;
  year?: number | null;
  category: Category;
  description?: GraphQLRichText | null;
  images?: GraphQLImage[] | null;
};
