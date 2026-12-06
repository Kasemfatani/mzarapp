// next.config.js
module.exports = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'maps.googleapis.com',
          pathname: '/maps/api/staticmap',
        },
      ],
      domains: ['mzarapp.com','app.mzarapp.com','dash.mzarapp.com','beta.mzarapp.com', 'images.unsplash.com', 'dummyimage.com','mzar_landing.test','mzar.test'], // Add your external domain here
    },
  };
