const fs = require("fs");

const mergeUniversities = async () => {
  fs.readFile(
    "./data/universityData/university_data_1.json",
    "utf-8",
    (err, data) => {
      if (err) {
        console.error("Error reading data file: ", err);
        return;
      }
      const jsonData_1 = JSON.parse(data);
      // const universityNameArr = Object.keys(jsonData);
      // console.log("universityNameArr length: ", universityNameArr.length);

      // //converting to set
      // const universityNameSet = new Set(universityNameArr);
      // console.log("universityNameSet length: ", universityNameSet.size);

      fs.readFile(
        "./data/universityData/university_data.json",
        "utf-8",
        (err, data) => {
          if (err) {
            console.error("Error reading data file: ", err);
            return;
          }
          const jsonData = JSON.parse(data);

          const mergedObj = Object.assign({}, jsonData_1, jsonData);
          console.log(Object.keys(mergedObj).length);

          //writing new file
          fs.writeFile(
            "new_university_data.json",
            JSON.stringify(mergedObj, null, 2),
            "utf-8",
            (writeErr) => {
              if (writeErr) {
                console.error("Error writing the file:", writeErr);
                return;
              }

              console.log("University data added in new file");
            }
          );
        }
      );
    }
  );
};

module.exports = mergeUniversities;
