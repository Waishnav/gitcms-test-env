import { configureFilters } from './_config/filters.js'

export default function (eleventyConfig) {
  // Images live beside each post, so they are copied with it.
  eleventyConfig.addPassthroughCopy('content/**/*.{png,webp}')
  configureFilters(eleventyConfig)
  eleventyConfig.addCollection('posts', (api) => api.getFilteredByGlob('content/blog/*/index.md'))
}

export const config = {
  dir: { input: 'content', includes: '../_includes', data: '../_data', output: '_site' },
  markdownTemplateEngine: 'njk',
}
