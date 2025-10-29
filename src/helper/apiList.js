require("dotenv").config();

const API_KEY = process.env.CLG_API_KEY;
const BASE_URL = process.env.CLG_API_URL;

// const generatApiUrl = () => {
//   let urlArr = [];
//   for (let page = 0; page <= 321; page++) {
//     urlArr.push(`${BASE_URL}?api_key=${API_KEY}&page=${page}`);
//   }
//   return urlArr;
// };

const totalPages = 322;
// const totalPages = 4;
const urls = Array.from(
  { length: totalPages },
  (_, i) => `${BASE_URL}?api_key=${API_KEY}&page=${i}`
);

module.exports = urls;
