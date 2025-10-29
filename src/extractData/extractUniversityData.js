const axios = require("axios");
const safeNumber = require("../helper/safeNumber");
const {
  insertUniversitiesNew,
  insertProgramData,
} = require("../db/insertData");

const extractUniversityData = async (url) => {
  try {
    const response = await axios.get(url);
    // console.log("🔍 Raw API response for", url);
    // console.dir(response.data.results, { depth: null });
    const data = response.data.results; // depends on your API shape

    const universities = data.map((item) => {
      const school = item.latest?.school || {};
      const student = item.latest?.student || {};
      const cost = item.latest?.cost || {};
      const admissions = item.latest?.admissions || {};
      const aid = item.latest?.aid || {};

      return {
        name: school.name || null,
        alias: school.alias || null,
        school_url: school.school_url || null,
        city: school.city || null,
        admission_rate: admissions.admission_rate.overall || null,
        enrollment_all: student.enrollment.all || null,
        retention_rate: student.retention_rate.overall.full_time || null,
        state: school.state || null,
        ownership: school.ownership || null,
        accreditor: school.accreditor || null,
        price_calculator_url: school.price_calculator_url || null,

        student_size: safeNumber(student.size),
        enrollment_all: safeNumber(student.enrollment?.all),
        enrollment_undergrad: safeNumber(
          student.enrollment?.undergrad_12_month
        ),
        enrollment_grad: safeNumber(student.enrollment?.grad_12_month),

        // you can add these if they exist in your API:
        faculty_ratio: safeNumber(school.ft_faculty_rate),
        tuition_cost_program_year: safeNumber(cost.tuition.program_year),
        tuition_cost_in_state: safeNumber(cost.tuition.in_state),
        tuition_cost_out_of_state: safeNumber(cost.tuition.out_of_state),
        book_supply_cost: safeNumber(cost.booksupply),
        students_with_loan: safeNumber(aid.students_with_any_loan),

        cope6_id: item.ope6_id || null,
        cope8_id: item.ope8_id || null,
      };
    });
    // console.log("✅ Extracted universities:", universities.length);
    // console.dir(universities[0], { depth: null });

    console.log(
      `Extracted ${universities.length} universities from ${url} are: ${universities}`
    );

    // Push to DB
    await insertUniversitiesNew(universities);

    console.log(`✅ Inserted ${universities.length} universities from ${url}`);
  } catch (err) {
    console.error(`❌ Error processing ${url}:`, err.message);
  }
};

const extractProgramData = async (url) => {
  try {
    const response = await axios.get(url);
    const data = response.data.results; // the array of schools or items

    // Extract program-level details from each item
    const programsData = data.flatMap((item) => {
      const programs = item.latest?.programs?.cip_4_digit || [];
      return programs.map((program) => ({
        ope6_id: program.ope6_id || null,
        course_title: program.title || null,
        school_name: program.school?.name || null,
        credential_title: program.credential?.title || null,
      }));
    });

    console.log(`Extracted ${programsData.length} programs from ${url}`);

    // Push to DB
    await insertProgramData(programsData);

    console.log(`✅ Inserted ${programsData.length} programs from ${url}`);
  } catch (err) {
    console.error(`❌ Error processing ${url}:`, err.message);
  }
};

module.exports = { extractUniversityData, extractProgramData };
