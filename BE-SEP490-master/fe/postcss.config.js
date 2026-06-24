export default {
  plugins: {
    "@csstools/postcss-global-data": {
      files: ["./src/styles/variables.css"],
    },
    "postcss-preset-env": {
      stage: 1,
      features: {
        "custom-media-queries": true,
      },
    },
  },
};
