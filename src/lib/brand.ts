/**
 * Optional real brand images. Drop files named exactly
 *   logo.(png|jpg|svg|webp)    → replaces the built-in logo mark
 *   banner.(png|jpg|svg|webp)  → becomes the hero background photo
 * into  src/assets/brand/  and rebuild — nothing else to change.
 */
const logoFiles = import.meta.glob('../assets/brand/logo.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const bannerFiles = import.meta.glob('../assets/brand/banner.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const customLogoUrl: string | null = Object.values(logoFiles)[0] ?? null;
export const customBannerUrl: string | null = Object.values(bannerFiles)[0] ?? null;
