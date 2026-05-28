export const roles = [
  { id: "employee", label: "Employee" },
  { id: "manager", label: "Manager" },
  { id: "delivery_head", label: "Delivery Head" },
  { id: "hr", label: "HR" },
  { id: "admin", label: "Admin" }
];

export const demoUsers = {
  employee: {
    id: "u5",
    name: "Ashis Kumar",
    email: "asis@systeldian.in",
    role: "employee",
    department: "Engineering",
    position: "React Developer",
    manager: "Nisha Rao",
    location: "Noida"
  },
  manager: {
    id: "u4",
    name: "Nisha Rao",
    email: "manager@systeldian.in",
    role: "manager",
    department: "Engineering",
    position: "Project Manager",
    location: "Noida"
  },
  delivery_head: {
    id: "u3",
    name: "Kabir Anand",
    email: "delivery@systeldian.in",
    role: "delivery_head",
    department: "Delivery",
    position: "Delivery Head",
    location: "Gurugram"
  },
  hr: {
    id: "u2",
    name: "Riya Sharma",
    email: "hr@systeldian.in",
    role: "hr",
    department: "People Ops",
    position: "HR Manager",
    location: "Noida"
  },
  admin: {
    id: "u1",
    name: "Aarav Mehta",
    email: "admin@systeldian.in",
    role: "admin",
    department: "Leadership",
    position: "System Admin",
    location: "Noida"
  }
};

export const employees = [
  {
    id: "u5",
    employeeCode: "SYD-005",
    name: "Ashis Kumar",
    email: "asis@systeldian.in",
    department: "Engineering",
    position: "React Developer",
    status: "Probation",
    manager: "Nisha Rao",
    joiningDate: "20 May 2026",
    birthday: "28 May",
    location: "Noida",
    skills: ["React", "Node.js", "MongoDB"]
  },
  {
    id: "u6",
    employeeCode: "SYD-006",
    name: "Meera Iyer",
    email: "meera@systeldian.in",
    department: "QA",
    position: "Automation Engineer",
    status: "Active",
    manager: "Nisha Rao",
    joiningDate: "11 Feb 2025",
    birthday: "14 Jun",
    location: "Bengaluru",
    skills: ["Playwright", "API Testing", "CI/CD"]
  },
  {
    id: "u7",
    employeeCode: "SYD-007",
    name: "Dev Malik",
    email: "dev@systeldian.in",
    department: "Delivery",
    position: "Scrum Master",
    status: "Active",
    manager: "Kabir Anand",
    joiningDate: "03 Sep 2024",
    birthday: "03 Oct",
    location: "Gurugram",
    skills: ["Agile", "Jira", "Reporting"]
  }
];

export const leaveRequests = [
  {
    id: "l1",
    employee: "Ashis Kumar",
    type: "Casual Leave",
    from: "03 Jun 2026",
    to: "04 Jun 2026",
    days: 2,
    status: "Pending",
    reason: "Family function"
  },
  {
    id: "l2",
    employee: "Meera Iyer",
    type: "Sick Leave",
    from: "27 May 2026",
    to: "27 May 2026",
    days: 1,
    status: "Approved",
    reason: "Medical appointment"
  },
  {
    id: "l3",
    employee: "Dev Malik",
    type: "Work From Home",
    from: "29 May 2026",
    to: "29 May 2026",
    days: 1,
    status: "Pending",
    reason: "Client calls from home office"
  }
];

export const assets = [
  { id: "a1", employee: "Ashis Kumar", name: "MacBook Pro 14", category: "Laptop", serial: "MBP-SYS-005", status: "Assigned" },
  { id: "a2", employee: "Meera Iyer", name: "Dell Latitude 7440", category: "Laptop", serial: "DL-SYS-006", status: "Assigned" },
  { id: "a3", employee: "Unassigned", name: "iPhone 15", category: "Mobile", serial: "IP-SYS-009", status: "Available" }
];

export const payroll = [
  { id: "p1", employee: "Ashis Kumar", month: "May 2026", gross: 85000, deductions: 3500, net: 81500, status: "Processed" },
  { id: "p2", employee: "Meera Iyer", month: "May 2026", gross: 92000, deductions: 4800, net: 87200, status: "Paid" },
  { id: "p3", employee: "Dev Malik", month: "May 2026", gross: 110000, deductions: 6100, net: 103900, status: "Processed" }
];

export const documents = [
  { id: "d1", employee: "Ashis Kumar", title: "Appointment Letter", type: "Appointment", date: "20 May 2026" },
  { id: "d2", employee: "Ashis Kumar", title: "May Salary Slip", type: "Salary Slip", date: "28 May 2026" },
  { id: "d3", employee: "Meera Iyer", title: "Appreciation Letter", type: "Appreciation", date: "10 Apr 2026" }
];

export const notifications = [
  { id: "n1", title: "New team member", message: "Ashis Kumar has joined SYSDALDYN as React Developer.", type: "joining", unread: true },
  { id: "n2", title: "Birthday reminder", message: "Ashis Kumar has a birthday today. Plan a wish from the team.", type: "birthday", unread: true },
  { id: "n3", title: "Leave approval pending", message: "2 leave requests are waiting for manager approval.", type: "leave", unread: false }
];

export const attendance = [
  { id: "at1", employee: "Ashis Kumar", date: "28 May 2026", checkIn: "09:48 AM", checkOut: "-", mode: "Office", status: "Present" },
  { id: "at2", employee: "Meera Iyer", date: "28 May 2026", checkIn: "09:31 AM", checkOut: "-", mode: "Remote", status: "Present" },
  { id: "at3", employee: "Dev Malik", date: "28 May 2026", checkIn: "10:12 AM", checkOut: "-", mode: "Hybrid", status: "Late" }
];
