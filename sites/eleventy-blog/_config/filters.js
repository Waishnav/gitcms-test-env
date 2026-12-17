export function configureFilters(eleventyConfig) {
  eleventyConfig.addFilter('readableDate', (date) => new Date(date).toLocaleDateString('en-GB', { dateStyle: 'long' }))
  eleventyConfig.addFilter('excerpt', (text = '') => text.split('\n\n')[0])
}
