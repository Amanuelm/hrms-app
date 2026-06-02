import mockDb from '../data/mockDb.json';

// Simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Keep a local copy of the data in memory to allow mutations during the session
let db = { ...mockDb };

export const employeeApi = {
  getEmployees: async () => {
    await delay(500);
    return [...db.employees];
  },
  addEmployee: async (employee) => {
    await delay(500);
    const newEmployee = {
      ...employee,
      id: `EMP-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      initials: employee.name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2),
      color: ['blue', 'teal', 'grape', 'orange', 'indigo', 'green', 'red'][Math.floor(Math.random() * 7)]
    };
    db.employees.push(newEmployee);
    return newEmployee;
  }
};

export const jobApi = {
  getJobs: async () => {
    await delay(500);
    return [...db.jobs];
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
    db.jobs.push(newJob);
    return newJob;
  }
};
