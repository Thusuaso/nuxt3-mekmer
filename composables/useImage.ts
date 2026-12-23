/**
 * Görsel yolu çözücü.
 *
 * runtimeConfig.public.usePlaceholderImages true iken Unsplash placeholder'ı,
 * false iken public/images/ altındaki kendi fotoğrafımızı döndürür.
 *
 * Fotoğraflarını public/images/ altına attıktan sonra nuxt.config.ts'te
 * usePlaceholderImages'ı false yap (ya da .env'e
 * NUXT_PUBLIC_USE_PLACEHOLDER_IMAGES=false ekle) — tek satırda hepsi değişir.
 */
export function useImage() {
  const config = useRuntimeConfig()

  const src = (local: string, placeholder: string) =>
    config.public.usePlaceholderImages ? placeholder : local

  return { src }
}
