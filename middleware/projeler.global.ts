import { showProjects } from '~/data/site'

/** Projeler bölümü kapalıyken /projeler ve altındaki sayfalar 404 döner. */
export default defineNuxtRouteMiddleware((to) => {
  if (!showProjects && /^\/projeler(\/|$)/i.test(to.path)) {
    return abortNavigation(createError({ statusCode: 404, statusMessage: 'Page not found' }))
  }
})
