const fetchingUniversityData = async (apiUrl) => {
  try {
    const response = await axios.get(apiUrl);
    return response.data;
  } catch (error) {
    console.error("Error fetching data from API:", error);
  }
};
module.exports = fetchingUniversityData;
