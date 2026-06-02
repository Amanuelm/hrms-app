import mockDb from '../data/mockDb.json';

// Simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Keep a local copy of the data in memory to allow mutations during the session
let db = { ...mockDb };

// Helper for pagination
const paginate = (array, page, pageSize) => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    data: array.slice(start, end),
    totalCount: array.length,
    page,
    pageSize
  };
};

export const employeeApi = {
  getEmployees: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.employees, page, pageSize);
  },
  addEmployee: async (employee) => {
    await delay(500);
    const newEmployee = {
      ...employee,
      id: `EMP-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      initials: employee.name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2),
      color: ['blue', 'teal', 'grape', 'orange', 'indigo', 'green', 'red'][Math.floor(Math.random() * 7)]
    };
    db.employees.unshift(newEmployee);
    return newEmployee;
  }
};

export const jobApi = {
  getJobs: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.jobs, page, pageSize);
  },
  addJob: async (job) => {
    await delay(500);
    const newJob = {
      ...job,
      id: `REQ-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      applicants: 0,
      newApplicants: 0,
      datePosted: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    db.jobs.unshift(newJob);
    return newJob;
  }
};

export const attendanceApi = {
  getAttendance: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.attendance, page, pageSize);
  }
};

export const leaveApi = {
  getLeaves: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.leave, page, pageSize);
  }
};

export const payrollApi = {
  getPayroll: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.payroll, page, pageSize);
  }
};

export const onboardingApi = {
  getOnboarding: async ({ page = 1, pageSize = 10 } = {}) => {
    await delay(500);
    return paginate(db.onboarding, page, pageSize);
  }
};
