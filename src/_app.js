const express = require("express");
const axios = require("axios");
const fs = require("fs");
require("dotenv").config();
const mergeUniversities = require("./mergeUniversities");
const insertUniversities = require("./db/insertData");

const app = express();

const API_KEY = process.env.CLG_API_KEY;
const BASE_URL = process.env.CLG_API_URL;
const URL = `${BASE_URL}?api_key=${API_KEY}&page=23&per_page=100`;

// async function fetchAndSaveFullResponse() {
//     try {
//         const response = await axios.get(URL);

//         console.log('API Response:', response.data);

//         // Save the entire API response to a JSON file
//         fs.writeFileSync('./data/full_api_response_page_23.json', JSON.stringify(response.data, null, 2), 'utf-8');
//         console.log('Full API response saved to full_api_response.json');
//     } catch (error) {
//         console.error('Error fetching API response:', error);
//     }
// }

// fetchAndSaveFullResponse();

// start with 5

//2
// function extractUniversityNames() {
//     // Read the full API response
//     fs.readFile('./data/full_api_response_page_23.json', 'utf-8', (err, data) => {
//         if (err) {
//             console.error('Error reading the file:', err);
//             return;
//         }

//         // Parse the JSON data
//         const jsonData = JSON.parse(data);

//         // Extract the university names from the results
//         const universityNames = jsonData.results.map(item => item.latest.school.name);

//         // Read the existing university names file
//         fs.readFile('university_names.json', 'utf-8', (readErr, existingData) => {
//             let existingNames = [];

//             if (readErr) {
//                 // If the file doesn't exist yet, initialize an empty array
//                 console.log('No existing file found. Creating a new one.');
//             } else {
//                 // Parse existing data if the file exists
//                 const existingJson = JSON.parse(existingData);
//                 existingNames = existingJson.university_names || [];
//             }

//             // Append the new names to the existing ones
//             const updatedNames = [...existingNames, ...universityNames];

//             // Prepare the data to be written to the new file
//             const resultData = { university_names: updatedNames };

//             // Write the updated university names to 'university_names.json'
//             fs.writeFile('university_names.json', JSON.stringify(resultData, null, 2), 'utf-8', (writeErr) => {
//                 if (writeErr) {
//                     console.error('Error writing the file:', writeErr);
//                     return;
//                 }

//                 console.log('University names have been appended to university_names.json');
//             });
//         });
//     });
// }

// // Call the function to execute
// extractUniversityNames();

//3
// Function to get university data from the API for each university
// async function fetchUniversityData() {
//     // Read the university names from the file
//     fs.readFile('university_names.json', 'utf-8', async (err, data) => {
//         if (err) {
//             console.error('Error reading the file:', err);
//             return;
//         }

//         const universities = JSON.parse(data).university_names;

//         const universityData = {};

//         for (const university of universities) {
//             try {
//                 // Make the API call for each university
//                 const response = await axios.get(BASE_URL, {
//                     params: {
//                         'api_key': API_KEY,
//                         'school.name': university,
//                         'fields': 'school.name,latest.student.size,school.alias,school.school_url,school.city,school.state,latest.school.peps_ownership,school.accreditor,latest.admissions.admission_rate.overall,latest.student.retention_rate.overall.full_time,latest.student.demographics.student_faculty_ratio,latest.student.enrollment,latest.cost.booksupply,latest.cost.tuition,latest.aid.students_with_any_loan,ope6_id,ope8_id,school.price_calculator_url'
//                     }
//                 });

//                 const data = (response.data.results[0]);
//                 // console.log(data);
//                 console.log(data['latest.student.size']);

//                 if (data) {
//                     // Store the university data with its name as the key
//                     universityData[university] = {
//                         student_size: data['latest.student.size'] || 'N/A',  // Corrected key for student size
//                         alias: data['school.alias'] || 'N/A',
//                         school_url: data['school.school_url'] || 'N/A',
//                         city: data['school.city'] || 'N/A',
//                         state: data['school.state'] || 'N/A',
//                         ownership: data['latest.school.peps_ownership'] || 'N/A',  // Corrected key for school ownership
//                         accreditor: data['school.accreditor'] || 'N/A',
//                         admission_rate: data['latest.admissions.admission_rate.overall'] || 'N/A',  // Corrected key for admission rate
//                         retention_rate: data['latest.student.retention_rate.overall.full_time'] || 'N/A',  // Corrected key for retention rate
//                         faculty_ratio: data['latest.student.demographics.student_faculty_ratio'] || 'N/A',  // Corrected key for faculty ratio
//                         enrollment_all: data['latest.student.enrollment.all'] || 'N/A',  // Corrected key for enrollment
//                         enrollment_undergrad: data['latest.student.enrollment.undergrad_12_month'] || 'N/A',  // Corrected key for enrollment
//                         enrollment_grad: data['latest.student.enrollment.grad_12_month'] || 'N/A',  // Corrected key for enrollment
//                         book_supply_cost: data['latest.cost.booksupply'] || 'N/A',  // Corrected key for book supply cost
//                         tuition_cost_in_state: data['latest.cost.tuition.in_state'] || 'N/A',  // Corrected key for tuition cost
//                         tuition_cost_out_of_state: data['latest.cost.tuition.out_of_state'] || 'N/A',  // Corrected key for tuition cost
//                         tuition_cost_program_year: data['latest.cost.tuition.program_year'] || 'N/A',  // Corrected key for tuition cost
//                         students_with_loan: data['latest.aid.students_with_any_loan'] || 'N/A',  // Corrected key for students with loan
//                         cope6_id: data['ope6_id'] || 'N/A',
//                         cope8_id: data['ope8_id'] || 'N/A',
//                         price_calculator_url: data['school.price_calculator_url'] || 'N/A'
//                     };
//                     console.log(`Data for ${university} fetched successfully.`);
//                 }
//             } catch (error) {
//                 console.error(`Error fetching data for ${university}:`, error.message);
//             }
//         }

//         // Write the collected data into a JSON file
//         fs.writeFile('university_data.json', JSON.stringify(universityData, null, 2), 'utf-8', (writeErr) => {
//             if (writeErr) {
//                 console.error('Error writing the file:', writeErr);
//                 return;
//             }
//             console.log('University data has been saved to university_data.json');
//         });
//     });
// }

// // Call the function to fetch and store the university data
// fetchUniversityData();

// mergeUniversities();
insertUniversities();
module.exports = app;
