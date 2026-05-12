const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('../models/Employee');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const ranks = ['Inspector', 'Sub-Inspector', 'Assistant Sub-Inspector', 'Head Constable', 'Constable'];
const genders = ['Male', 'Female'];
const statuses = ['Active', 'On Duty', 'On Leave'];

const seedEmployees = async () => {
  try {
    await Employee.deleteMany();

    const employees = [];
    for (let i = 1; i <= 150; i++) {
      const gender = i % 3 === 0 ? 'Female' : 'Male'; // Mix of male and female
      const firstName = gender === 'Male' ? 
        ['Rajesh', 'Amit', 'Suresh', 'Vikram', 'Anil', 'Deepak', 'Manoj', 'Pankaj', 'Sanjay', 'Rahul'][Math.floor(Math.random() * 10)] :
        ['Priya', 'Anjali', 'Kavita', 'Suman', 'Reena', 'Sunita', 'Pooja', 'Neha', 'Jyoti', 'Meena'][Math.floor(Math.random() * 10)];
      
      const lastName = ['Singh', 'Kumar', 'Yadav', 'Mishra', 'Sharma', 'Verma', 'Gupta', 'Maurya', 'Patel', 'Tiwari'][Math.floor(Math.random() * 10)];

      employees.push({
        employeeId: `EMP${1000 + i}`,
        name: `${firstName} ${lastName}`,
        rank: ranks[Math.floor(Math.random() * ranks.length)],
        phone: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
        gender: gender,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        joiningDate: new Date(2015 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
      });
    }

    await Employee.insertMany(employees);
    console.log('150 Employees Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedEmployees();
