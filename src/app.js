const express = require("express");

// const generatApiUrl = require("./helper/apiList");
const urls = require("./helper/apiList");
const {
  // extractUniversityData,
  extractProgramData,
} = require("./extractData/extractUniversityData");

// console.log("Total URLs to process:", urls);
const app = express();
const runScraper = async () => {
  const batchSize = 5; // adjust to 5–10 depending on your CPU/network

  // Loop through URLs in batches
  for (let i = 0; i < urls.length; i += batchSize) {
    // Create a batch of URLs
    const batch = urls.slice(i, i + batchSize);

    console.log(`Processing pages ${i + 1} to ${i + batch.length}...`);

    // Process the batch in parallel
    await Promise.all(batch.map((url) => extractProgramData(url)));

    console.log(`✅ Completed batch ${i / batchSize + 1}`);
  }
};

runScraper();

// extractUniversityData(
//   "https://api.data.gov/ed/collegescorecard/v1/schools?api_key=uqjSyJwK2xmhlWomYZztYGLQofaMMoeeUVxsOwqK&page=0"
// );

module.exports = app;
