import type { APIRoute, GetStaticPaths } from 'astro';
import { siteLocales, type SiteLocale } from '~/lib/site-locales.mjs';
import { mapCatalogue } from '~/lib/map-catalogue';
import { guideCountry, guideBasin } from '~/data/geography/sailing-atlas';
import { placeIndex } from '~/lib/place-index.mjs';

export const getStaticPaths = (() =>
  siteLocales.map((locale) => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;
// The Greek overview has a dedicated route and is not a map marker.
const editions = Object.fromEntries(
  siteLocales.map((locale) => [
    locale,
    [
      ...mapCatalogue(locale),
      {
        title: new Intl.DisplayNames([locale === 'ua' ? 'uk' : locale], { type: 'region' }).of('GR'),
        href: '/' + locale + '/greece-sailing/',
      },
    ],
  ]),
);
export const GET: APIRoute<{ locale: SiteLocale }> = ({ props: { locale } }) =>
  Response.json(placeIndex(editions, locale, guideCountry, guideBasin));
