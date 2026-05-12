const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getStats
} = require('../controllers/employeeController');

router.route('/').get(getEmployees).post(createEmployee);
router.route('/stats').get(getStats);
router.route('/:id').get(getEmployeeById).put(updateEmployee).delete(deleteEmployee);

module.exports = router;
