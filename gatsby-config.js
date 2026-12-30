module.exports = {
  siteMetadata: {
    title: 'Akshat Sinha',
    author: 'Akshat Sinha',
    description:
      'Senior Site Reliability Engineer at Rubrik. Network security professional.',
    siteUrl: 'https://akshatsinha.netlify.app',
  },
  plugins: [
    'gatsby-plugin-postcss',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Akshat Sinha',
        short_name: 'Akshat',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#071426',
        display: 'minimal-ui',
        icon: 'src/images/logo.png',
      },
    },
  ],
}
