const Employee = require('../models/Employee');

// @desc    Get all employees
// @route   GET /api/employees
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({});
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single employee
// @route   GET /api/employees/:id
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (employee) {
      res.json(employee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an employee
// @route   POST /api/employees
const createEmployee = async (req, res) => {
  const { employeeId, name, rank, phone, gender, status, joiningDate } = req.body;

  try {
    const employeeExists = await Employee.findOne({ employeeId });

    if (employeeExists) {
      res.status(400).json({ message: 'Employee already exists' });
      return;
    }

    const employee = await Employee.create({
      employeeId,
      name,
      rank,
      phone,
      gender,
      status,
      joiningDate,
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an employee
// @route   PUT /api/employees/:id
const updateEmployee = async (req, res) => {
  const { employeeId, name, rank, phone, gender, status, joiningDate } = req.body;

  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      employee.employeeId = employeeId || employee.employeeId;
      employee.name = name || employee.name;
      employee.rank = rank || employee.rank;
      employee.phone = phone || employee.phone;
      employee.gender = gender || employee.gender;
      employee.status = status || employee.status;
      employee.joiningDate = joiningDate || employee.joiningDate;

      const updatedEmployee = await employee.save();
      res.json(updatedEmployee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an employee
// @route   DELETE /api/employees/:id
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      await Employee.deleteOne({ _id: employee._id });
      res.json({ message: 'Employee removed' });
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get statistics
// @route   GET /api/employees/stats
const getStats = async (req, res) => {
  try {
    const total = await Employee.countDocuments();
    const active = await Employee.countDocuments({ status: 'Active' });
    const onDuty = await Employee.countDocuments({ status: 'On Duty' });
    const male = await Employee.countDocuments({ gender: 'Male' });
    const female = await Employee.countDocuments({ gender: 'Female' });

    res.json({
      total,
      active,
      onDuty,
      male,
      female
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getStats
};
