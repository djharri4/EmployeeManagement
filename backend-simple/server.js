const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 8080;
const JWT_SECRET = 'your-256-bit-secret-key-change-this-in-production-minimum-32-characters';

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// In-memory storage
const users = new Map();
const organizations = new Map();
const employees = new Map();
const benefitPlans = new Map();
const payRecords = new Map();

// Initialize default admin user (password: password123)
const adminPassword = bcrypt.hashSync('password123', 10);
users.set('admin@test.com', {
  id: uuidv4(),
  email: 'admin@test.com',
  password: adminPassword,
  name: 'Admin User',
  role: 'ORG_ADMIN',
  orgId: null,
  createdAt: new Date().toISOString()
});

// JWT middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    if (users.has(email)) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      name,
      role: 'ORG_ADMIN',
      orgId: null,
      createdAt: new Date().toISOString()
    };

    users.set(email, user);

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, orgId: user.orgId },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        orgId: user.orgId
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.get(email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, orgId: user.orgId },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        orgId: user.orgId
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Organization Routes
app.get('/api/org', authenticateToken, (req, res) => {
  const user = users.get(req.user.email);
  if (!user || !user.orgId) {
    return res.status(404).json({ message: 'Organization not found' });
  }
  const org = organizations.get(user.orgId);
  if (!org) return res.status(404).json({ message: 'Organization not found' });
  res.json(org);
});

app.post('/api/org', authenticateToken, (req, res) => {
  const user = users.get(req.user.email);
  const org = {
    id: uuidv4(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  organizations.set(org.id, org);
  user.orgId = org.id;
  users.set(user.email, user);
  res.json(org);
});

app.put('/api/org', authenticateToken, (req, res) => {
  const user = users.get(req.user.email);
  if (!user.orgId) return res.status(404).json({ message: 'Organization not found' });
  const org = organizations.get(user.orgId);
  if (!org) return res.status(404).json({ message: 'Organization not found' });
  Object.assign(org, req.body);
  organizations.set(org.id, org);
  res.json(org);
});

// Employee Routes
app.get('/api/employees', authenticateToken, (req, res) => {
  const orgId = req.query.orgId;
  const user = users.get(req.user.email);
  if (orgId !== user.orgId) return res.sendStatus(403);
  
  const orgEmployees = Array.from(employees.values()).filter(e => e.orgId === orgId);
  res.json(orgEmployees);
});

app.get('/api/employees/:id', authenticateToken, (req, res) => {
  const employee = employees.get(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  const user = users.get(req.user.email);
  if (employee.orgId !== user.orgId) return res.sendStatus(403);
  res.json(employee);
});

app.post('/api/employees', authenticateToken, (req, res) => {
  try {
    const user = users.get(req.user.email);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    if (!user.orgId) {
      return res.status(400).json({ message: 'User must have an organization. Please create an organization first.' });
    }
    const employee = {
      id: uuidv4(),
      ...req.body,
      orgId: user.orgId,
      benefitsAssignments: req.body.benefitsAssignments || [],
      status: req.body.status || 'ACTIVE'
    };
    employees.set(employee.id, employee);
    res.json(employee);
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/employees/:id', authenticateToken, (req, res) => {
  const employee = employees.get(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  const user = users.get(req.user.email);
  if (employee.orgId !== user.orgId) return res.sendStatus(403);
  Object.assign(employee, req.body);
  employees.set(employee.id, employee);
  res.json(employee);
});

app.delete('/api/employees/:id', authenticateToken, (req, res) => {
  const employee = employees.get(req.params.id);
  if (!employee) return res.status(404).json({ message: 'Employee not found' });
  const user = users.get(req.user.email);
  if (employee.orgId !== user.orgId) return res.sendStatus(403);
  employees.delete(req.params.id);
  res.sendStatus(204);
});

// Benefits Routes
app.get('/api/benefits', authenticateToken, (req, res) => {
  const orgId = req.query.orgId;
  const user = users.get(req.user.email);
  if (orgId !== user.orgId) return res.sendStatus(403);
  const plans = Array.from(benefitPlans.values()).filter(p => p.orgId === orgId);
  res.json(plans);
});

app.post('/api/benefits', authenticateToken, (req, res) => {
  const user = users.get(req.user.email);
  const plan = {
    id: uuidv4(),
    ...req.body,
    orgId: user.orgId,
    createdAt: new Date().toISOString()
  };
  benefitPlans.set(plan.id, plan);
  res.json(plan);
});

app.put('/api/benefits/:id', authenticateToken, (req, res) => {
  const plan = benefitPlans.get(req.params.id);
  if (!plan) return res.status(404).json({ message: 'Benefit plan not found' });
  const user = users.get(req.user.email);
  if (plan.orgId !== user.orgId) return res.sendStatus(403);
  Object.assign(plan, req.body);
  benefitPlans.set(plan.id, plan);
  res.json(plan);
});

app.delete('/api/benefits/:id', authenticateToken, (req, res) => {
  const plan = benefitPlans.get(req.params.id);
  if (!plan) return res.status(404).json({ message: 'Benefit plan not found' });
  const user = users.get(req.user.email);
  if (plan.orgId !== user.orgId) return res.sendStatus(403);
  benefitPlans.delete(req.params.id);
  res.sendStatus(204);
});

// Pay Routes
app.post('/api/pay/preview', authenticateToken, (req, res) => {
  const { orgId, periodStart, periodEnd } = req.body;
  const user = users.get(req.user.email);
  if (orgId !== user.orgId) return res.sendStatus(403);

  const orgEmployees = Array.from(employees.values()).filter(e => e.orgId === orgId && e.status === 'ACTIVE');
  const plans = Array.from(benefitPlans.values()).filter(p => p.orgId === orgId);
  const org = organizations.get(orgId);

  const preview = orgEmployees.map(emp => {
    const gross = calculateGrossPay(emp, org?.payCycle || 'BIWEEKLY');
    const deductions = calculateDeductions(emp, gross, plans);
    const employerContributions = calculateEmployerContributions(emp, gross, plans);
    const net = gross - deductions;

    return {
      employeeId: emp.id,
      employeeName: `${emp.firstName} ${emp.lastName}`,
      periodStart,
      periodEnd,
      gross,
      deductions,
      employerContributions,
      net
    };
  });

  res.json(preview);
});

app.post('/api/pay/mark-paid', authenticateToken, (req, res) => {
  const { orgId, periodStart, periodEnd } = req.body;
  const user = users.get(req.user.email);
  if (orgId !== user.orgId) return res.sendStatus(403);

  const orgEmployees = Array.from(employees.values()).filter(e => e.orgId === orgId && e.status === 'ACTIVE');
  const plans = Array.from(benefitPlans.values()).filter(p => p.orgId === orgId);
  const org = organizations.get(orgId);

  const records = orgEmployees.map(emp => {
    const gross = calculateGrossPay(emp, org?.payCycle || 'BIWEEKLY');
    const deductions = calculateDeductions(emp, gross, plans);
    const employerContributions = calculateEmployerContributions(emp, gross, plans);
    const net = gross - deductions;

    const record = {
      id: uuidv4(),
      orgId,
      employeeId: emp.id,
      periodStart,
      periodEnd,
      gross,
      deductions,
      employerContributions,
      net,
      createdAt: new Date().toISOString()
    };
    payRecords.set(record.id, record);
    return record;
  });

  res.json(records);
});

app.get('/api/pay/history', authenticateToken, (req, res) => {
  const { orgId, employeeId } = req.query;
  const user = users.get(req.user.email);
  if (orgId !== user.orgId) return res.sendStatus(403);

  let records = Array.from(payRecords.values()).filter(r => r.orgId === orgId);
  if (employeeId) {
    records = records.filter(r => r.employeeId === employeeId);
  }
  records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(records);
});

// Helper functions
function calculateGrossPay(employee, payCycle) {
  if (employee.payType === 'SALARY' && employee.annualSalary) {
    const cycles = { WEEKLY: 52, BIWEEKLY: 26, SEMI_MONTHLY: 24, MONTHLY: 12 };
    return employee.annualSalary / cycles[payCycle];
  } else if (employee.payType === 'HOURLY' && employee.hourlyRate) {
    return employee.hourlyRate * 80; // Assume 2 weeks = 80 hours
  }
  return 0;
}

function calculateDeductions(employee, gross, plans) {
  return (employee.benefitsAssignments || []).reduce((sum, assignment) => {
    const plan = plans.find(p => p.id === assignment.benefitPlanId);
    if (!plan) return sum;
    const amount = plan.contributionMode === 'PERCENTAGE' 
      ? gross * (assignment.employeeContribution / 100)
      : assignment.employeeContribution;
    return sum + amount;
  }, 0);
}

function calculateEmployerContributions(employee, gross, plans) {
  return (employee.benefitsAssignments || []).reduce((sum, assignment) => {
    const plan = plans.find(p => p.id === assignment.benefitPlanId);
    if (!plan) return sum;
    const amount = plan.contributionMode === 'PERCENTAGE'
      ? gross * (assignment.employerContribution / 100)
      : assignment.employerContribution;
    return sum + amount;
  }, 0);
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`✅ Ready to accept requests!`);
});

