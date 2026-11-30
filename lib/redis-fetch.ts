import { isAllowedFile } from '@/lib/site-data-config';
import { isSupabaseConfigured } from '@/lib/supabase-client';
import { readSiteDataFromSupabase } from '@/lib/site-data-store';
import { normalizeContact } from '@/lib/business';
import { fixWarrantyCopy } from '@/lib/site-copy';
import { BLOG_ARTICLES } from '@/lib/seo-content';
import areasJson from '@/data/areas.json';
import blogJson from '@/data/blog.json';
import brandsJson from '@/data/brands.json';
import contactJson from '@/data/contact.json';
import faqJson from '@/data/faq.json';
import locationsJson from '@/data/locations.json';
import metadataJson from '@/data/metadata.json';
import serviceDetailsJson from '@/data/service-details.json';
import servicesCommercialJson from '@/data/services-commercial.json';
import servicesResidentialJson from '@/data/services-residential.json';
import testimonialsJson from '@/data/testimonials.json';
import whyJson from '@/data/why.json';

// Bundled copy of the site content, used when Supabase cannot be reached so
// pages keep rendering instead of turning into 404s.
const FALLBACK_DATA: Record<string, unknown> = {
  'areas.json': areasJson,
  'blog.json': blogJson,
  'brands.json': brandsJson,
  'contact.json': contactJson,
  'faq.json': faqJson,
  'locations.json': locationsJson,
  'metadata.json': metadataJson,
  'service-details.json': serviceDetailsJson,
  'services-commercial.json': servicesCommercialJson,
  'services-residential.json': servicesResidentialJson,
  'testimonials.json': testimonialsJson,
  'why.json': whyJson,
};

function isEmpty(value: unknown) {
  if (value == null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value as object).length === 0;
  return false;
}

// Empty lists that are legitimately empty in the live data.
const MAY_BE_EMPTY = new Set(['testimonials.json']);

export type Area = { slug: string; name: string };

// Stored posts shorter than this are the original short versions.
const SHORT_POST_LENGTH = 1500;

function withFullArticles(posts: unknown) {
  if (!Array.isArray(posts)) return posts;
  return posts.map((post) => {
    const article = BLOG_ARTICLES[post?.slug];
    return article && String(post?.content ?? '').length < SHORT_POST_LENGTH ? { ...post, content: article } : post;
  });
}

function prepare(file: string, data: unknown) {
  if (file === 'contact.json') {
    return normalizeContact(data as Record<string, unknown> | null);
  }
  if (file === 'blog.json') {
    const posts = Array.isArray(data)
      ? data
          .map((post) => ({
            ...post,
            status: post.status ?? 'publish',
            json_ld: Array.isArray(post.json_ld) ? post.json_ld : [],
          }))
          .filter((post) => post.status === 'publish')
      : [];
    return fixWarrantyCopy(withFullArticles(posts));
  }
  return fixWarrantyCopy(data);
}

function fallback(file: string) {
  return prepare(file, structuredClone(FALLBACK_DATA[file] ?? null));
}

export async function getSiteData(file: string) {
  if (!isAllowedFile(file)) {
    throw new Error(`Unsupported site data key: ${file}`);
  }

  if (!isSupabaseConfigured()) {
    console.error(`Supabase is not configured; using bundled data for ${file}.`);
    return fallback(file);
  }

  try {
    const supabaseData = await readSiteDataFromSupabase(file);
    if (isEmpty(supabaseData) && !MAY_BE_EMPTY.has(file)) {
      console.error(`Supabase returned no data for ${file}; using bundled data.`);
      return fallback(file);
    }
    return prepare(file, supabaseData);
  } catch (error) {
    console.error(`Supabase read Error for ${file}; using bundled data:`, error);
    return fallback(file);
  }
}

export async function getAllSiteData() {
  const [
    contact, blog, servicesResidential, servicesCommercial, 
    testimonials, why, areas, locations, faq, brands, metadata
  ] = await Promise.all([
    getSiteData('contact.json'),
    getSiteData('blog.json'),
    getSiteData('services-residential.json'),
    getSiteData('services-commercial.json'),
    getSiteData('testimonials.json'),
    getSiteData('why.json'),
    getSiteData('areas.json'),
    getSiteData('locations.json'),
    getSiteData('faq.json'),
    getSiteData('brands.json'),
    getSiteData('metadata.json'),
  ]);

  return {
    contact: contact || {},
    blog: blog || [],
    servicesResidential: servicesResidential || [],
    servicesCommercial: servicesCommercial || [],
    testimonials: testimonials || [],
    why: why || {},
    areas: areas || {},
    locations: locations || {},
    faq: faq || [],
    brands: brands || {},
    metadata: metadata || {}
  };
}

export async function getServiceAreas(): Promise<Area[]> {
  const locations = (await getSiteData('locations.json')) as Record<string, { name?: string }> | null;
  return Object.entries(locations ?? {}).map(([slug, location]) => ({
    slug,
    name: slug === 'woodlands' ? 'The Woodlands' : location?.name || slug,
  }));
}
