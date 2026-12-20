import type { APIRoute, GetStaticPaths } from 'astro';
import { siteLocales, type SiteLocale } from '~/lib/site-locales.mjs';
import { mapCatalogue } from '~/lib/map-catalogue';

export const getStaticPaths = (() => siteLocales.map(locale => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ locale: SiteLocale }> = ({ props: { locale } }) => Response.json(mapCatalogue(locale));
