const studentName = "Alex Morgan";
const studentAge = 21;
const courseName = "JavaScript";
const courseFee = 20000;
const discountRate = 0.1;
const discountAmount = courseFee * discountRate;
const finalCourseFee = courseFee - discountAmount;

let registrationStatus = "Pending";
registrationStatus = "Approved";

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Course Name:", courseName);
console.log("Registration Status:", registrationStatus);
console.log("Course Fee:", courseFee);
console.log("Discount Amount:", discountAmount);
console.log("Final Course Fee:", finalCourseFee);