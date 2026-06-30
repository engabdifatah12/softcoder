/**
 * Hiiran Hospital Management System
 * Complete JavaScript functionality
 */

// ============================================
// SAMPLE DATA
// ============================================

let patients = [
  { id: 'P001', name: 'Mohamed Hassan', gender: 'Male', age: 45, phone: '+252 61 234 5678', address: 'Beledweyne Central', disease: 'Hypertension', doctor: 'Dr. Ahmed Hassan' },
  { id: 'P002', name: 'Amina Ali', gender: 'Female', age: 32, phone: '+252 61 345 6789', address: 'Hiran Region', disease: 'Diabetes Type 2', doctor: 'Dr. Fatima Ali' },
  { id: 'P003', name: 'Omar Yusuf', gender: 'Male', age: 28, phone: '+252 61 456 7890', address: 'Beledweyne North', disease: 'Asthma', doctor: 'Dr. Ahmed Hassan' },
  { id: 'P004', name: 'Halima Mohamed', gender: 'Female', age: 55, phone: '+252 61 567 8901', address: 'Beledweyne South', disease: 'Heart Disease', doctor: 'Dr. Ibrahim Noor' },
  { id: 'P005', name: 'Abdi Rahman', gender: 'Male', age: 62, phone: '+252 61 678 9012', address: 'Hiran District', disease: 'Kidney Disorder', doctor: 'Dr. Fatima Ali' }
];

let doctors = [
  { id: 'D001', name: 'Dr. Ahmed Hassan', spec: 'Cardiology', exp: 15, contact: '+252 61 111 2222', availability: 'Available', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop&crop=face' },
  { id: 'D002', name: 'Dr. Fatima Ali', spec: 'Neurology', exp: 12, contact: '+252 61 222 3333', availability: 'Available', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop&crop=face' },
  { id: 'D003', name: 'Dr. Ibrahim Noor', spec: 'Pediatrics', exp: 18, contact: '+252 61 333 4444', availability: 'Busy', photo: 'https://images.unsplash.com/photo-1622253692010-333f87298b74?w=400&h=300&fit=crop&crop=face' },
  { id: 'D004', name: 'Dr. Khadija Omar', spec: 'Surgery', exp: 10, contact: '+252 61 444 5555', availability: 'Available', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=300&fit=crop&crop=face' }
];

let nurses = [
  { id: 'N001', name: 'Nurse Aisha Mohamed', dept: 'Emergency', exp: 8, contact: '+252 61 555 6666', photo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&crop=face' },
  { id: 'N002', name: 'Nurse Halima Yusuf', dept: 'Pediatrics', exp: 6, contact: '+252 61 666 7777', photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop' },
  { id: 'N003', name: 'Nurse Fadumo Ali', dept: 'Cardiology', exp: 10, contact: '+252 61 777 8888', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop' }
];

let appointments = [
  { id: 'APT001', patient: 'Mohamed Hassan', doctor: 'Dr. Ahmed Hassan', date: '2026-05-31', time: '09:00', dept: 'Cardiology', status: 'Approved' },
  { id: 'APT002', patient: 'Amina Ali', doctor: 'Dr. Fatima Ali', date: '2026-05-31', time: '10:30', dept: 'Neurology', status: 'Pending' },
  { id: 'APT003', patient: 'Omar Yusuf', doctor: 'Dr. Ibrahim Noor', date: '2026-06-01', time: '14:00', dept: 'Pediatrics', status: 'Completed' },
  { id: 'APT004', patient: 'Halima Mohamed', doctor: 'Dr. Ahmed Hassan', date: '2026-06-02', time: '11:00', dept: 'Cardiology', status: 'Cancelled' },
  { id: 'APT005', patient: 'Abdi Rahman', doctor: 'Dr. Khadija Omar', date: '2026-06-03', time: '08:30', dept: 'Surgery', status: 'Pending' }
];

let medicines = [
  { id: 'M001', name: 'Paracetamol 500mg', category: 'Pain Relief', stock: 500, price: 2.50, expiry: '2027-06-15' },
  { id: 'M002', name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 45, price: 8.00, expiry: '2026-08-20' },
  { id: 'M003', name: 'Metformin 500mg', category: 'Diabetes', stock: 200, price: 5.50, expiry: '2027-03-10' },
  { id: 'M004', name: 'Aspirin 75mg', category: 'Cardiac', stock: 15, price: 3.00, expiry: '2026-07-01' },
  { id: 'M005', name: 'Insulin Glargine', category: 'Diabetes', stock: 80, price: 45.00, expiry: '2026-09-30' }
];

let labTests = [
  { id: 'LAB001', patient: 'Mohamed Hassan', type: 'Blood Test', doctor: 'Dr. Ahmed Hassan', date: '2026-05-30', status: 'Completed', results: 'Normal' },
  { id: 'LAB002', patient: 'Amina Ali', type: 'MRI', doctor: 'Dr. Fatima Ali', date: '2026-05-31', status: 'Processing', results: 'Pending' },
  { id: 'LAB003', patient: 'Omar Yusuf', type: 'X-Ray', doctor: 'Dr. Ibrahim Noor', date: '2026-05-29', status: 'Completed', results: 'Clear' },
  { id: 'LAB004', patient: 'Halima Mohamed', type: 'ECG', doctor: 'Dr. Ahmed Hassan', date: '2026-05-31', status: 'Pending', results: 'Pending' },
  { id: 'LAB005', patient: 'Abdi Rahman', type: 'Urine Test', doctor: 'Dr. Fatima Ali', date: '2026-05-28', status: 'Completed', results: 'Normal' }
];

let bills = [
  { id: 'BILL001', patient: 'Mohamed Hassan', service: 'Cardiology Consultation', amount: 150, date: '2026-05-30', status: 'Paid' },
  { id: 'BILL002', patient: 'Amina Ali', service: 'MRI Scan', amount: 350, date: '2026-05-31', status: 'Pending' },
  { id: 'BILL003', patient: 'Omar Yusuf', service: 'Pediatric Checkup', amount: 80, date: '2026-05-29', status: 'Paid' },
  { id: 'BILL004', patient: 'Halima Mohamed', service: 'ECG & Blood Test', amount: 120, date: '2026-05-31', status: 'Pending' },
  { id: 'BILL005', patient: 'Abdi Rahman', service: 'Surgery Consultation', amount: 200, date: '2026-05-28', status: 'Paid' }
];

let ambulanceRequests = [
  { id: 'AMB001', patient: 'Emergency Case #1', location: 'Beledweyne Market', time: '2026-05-31 08:15', priority: 'High', status: 'Dispatched' },
  { id: 'AMB002', patient: 'Fatima Ahmed', location: 'Hiran Road', time: '2026-05-31 10:30', priority: 'Medium', status: 'En Route' },
  { id: 'AMB003', patient: 'Hassan Omar', location: 'Central District', time: '2026-05-30 16:45', priority: 'High', status: 'Completed' },
  { id: 'AMB004', patient: 'Maryam Ali', location: 'North Beledweyne', time: '2026-05-31 12:00', priority: 'Low', status: 'Pending' }
];

let emergencyCases = [
  { id: 'EMG001', patient: 'Unknown Male', symptoms: 'Chest pain, difficulty breathing', severity: 'Critical', doctor: 'Dr. Ahmed Hassan', time: '2026-05-31 07:30', status: 'Active' },
  { id: 'EMG002', patient: 'Sahra Mohamed', symptoms: 'Severe abdominal pain', severity: 'Urgent', doctor: 'Dr. Khadija Omar', time: '2026-05-31 09:15', status: 'Active' },
  { id: 'EMG003', patient: 'Yusuf Abdi', symptoms: 'Head trauma from accident', severity: 'Critical', doctor: 'Dr. Fatima Ali', time: '2026-05-31 11:00', status: 'Stabilized' },
  { id: 'EMG004', patient: 'Khadija Hassan', symptoms: 'High fever, seizures', severity: 'Urgent', doctor: 'Dr. Ibrahim Noor', time: '2026-05-31 13:45', status: 'Active' }
];

const departments = [
  { name: 'Cardiology', icon: 'fa-heart-pulse', desc: 'Heart and cardiovascular care', gradient: 'from-red-500 to-pink-600' },
  { name: 'Neurology', icon: 'fa-brain', desc: 'Brain and nervous system disorders', gradient: 'from-purple-500 to-indigo-600' },
  { name: 'Pediatrics', icon: 'fa-baby', desc: 'Healthcare for infants and children', gradient: 'from-blue-400 to-cyan-500' },
  { name: 'Orthopedics', icon: 'fa-bone', desc: 'Bone, joint, and muscle treatment', gradient: 'from-orange-500 to-amber-600' },
  { name: 'Surgery', icon: 'fa-scissors', desc: 'Surgical procedures and operations', gradient: 'from-teal-500 to-green-600' },
  { name: 'Radiology', icon: 'fa-x-ray', desc: 'Medical imaging and diagnostics', gradient: 'from-gray-600 to-gray-800' },
  { name: 'Dentistry', icon: 'fa-tooth', desc: 'Oral health and dental care', gradient: 'from-sky-400 to-blue-600' },
  { name: 'Emergency', icon: 'fa-truck-medical', desc: '24/7 emergency medical services', gradient: 'from-red-600 to-rose-700' }
];

const activities = [
  { activity: 'New patient registered', user: 'Admin', time: '2 min ago', status: 'Success' },
  { activity: 'Appointment approved', user: 'Dr. Ahmed', time: '15 min ago', status: 'Info' },
  { activity: 'Lab results uploaded', user: 'Lab Tech', time: '32 min ago', status: 'Success' },
  { activity: 'Emergency case admitted', user: 'Nurse Aisha', time: '1 hr ago', status: 'Warning' },
  { activity: 'Bill payment received', user: 'Billing', time: '2 hrs ago', status: 'Success' }
];

// Chart instances
let lineChartInstance = null;
let barChartInstance = null;
let pieChartInstance = null;

let currentAppointmentFilter = 'all';

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initSidebar();
  initDropdowns();
  initForms();
  initSearch();
  initCounters();
  renderAllData();
  initCharts();
  renderCalendar();
  renderActivities();
});

// ============================================
// THEME (Dark/Light Mode)
// ============================================

function initTheme() {
  const saved = localStorage.getItem('hiiran-theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
    updateThemeIcon(true);
  }

  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('hiiran-theme', isDark ? 'dark' : 'light');
  updateThemeIcon(isDark);
  refreshCharts();
}

function updateThemeIcon(isDark) {
  const icon = document.getElementById('theme-icon');
  icon.className = isDark ? 'fas fa-sun text-lg text-yellow-400' : 'fas fa-moon text-lg text-gray-600';
}

function isDarkMode() {
  return document.documentElement.classList.contains('dark');
}

function getChartColors() {
  const dark = isDarkMode();
  return {
    text: dark ? '#e5e7eb' : '#374151',
    grid: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    blue: '#0066cc',
    green: '#00b894',
    purple: '#673ab7',
    orange: '#ff9800'
  };
}

// ============================================
// NAVIGATION
// ============================================

function initNavigation() {
  document.querySelectorAll('[data-section]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      if (section) navigateTo(section);
    });
  });

  document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    handleLogout();
  });

  document.getElementById('profile-logout').addEventListener('click', (e) => {
    e.preventDefault();
    handleLogout();
  });
}

function navigateTo(sectionId) {
  document.querySelectorAll('.section').forEach(s => {
    s.classList.add('hidden');
    s.classList.remove('active');
  });

  const target = document.getElementById(`section-${sectionId}`);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });

  closeSidebarMobile();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (sectionId === 'dashboard') {
    setTimeout(() => {
      initCounters();
      refreshCharts();
    }, 100);
  }
}

// ============================================
// SIDEBAR
// ============================================

function initSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('hidden');
  });

  overlay.addEventListener('click', closeSidebarMobile);
}

function closeSidebarMobile() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.add('hidden');
}

// ============================================
// DROPDOWNS
// ============================================

function initDropdowns() {
  const dropdowns = [
    { btn: 'notif-btn', menu: 'notif-dropdown' },
    { btn: 'msg-btn', menu: 'msg-dropdown' },
    { btn: 'profile-btn', menu: 'profile-dropdown' }
  ];

  dropdowns.forEach(({ btn, menu }) => {
    document.getElementById(btn).addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllDropdowns();
      document.getElementById(menu).classList.toggle('hidden');
    });
  });

  document.addEventListener('click', closeAllDropdowns);
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.add('hidden'));
}

// ============================================
// MODALS
// ============================================

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal:not(.hidden)').forEach(m => {
      m.classList.add('hidden');
    });
    document.body.style.overflow = '';
  }
});

// ============================================
// NOTIFICATIONS (Toast)
// ============================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ============================================
// ANIMATED COUNTERS
// ============================================

function initCounters() {
  document.querySelectorAll('.stat-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (target >= 1000) {
        el.textContent = prefix + current.toLocaleString();
      } else {
        el.textContent = prefix + current;
      }

      if (progress < 1) requestAnimationFrame(update);
    }

    el.textContent = prefix + '0';
    requestAnimationFrame(update);
  });
}

// ============================================
// CHARTS (Chart.js)
// ============================================

function initCharts() {
  const colors = getChartColors();

  // Line Chart
  const lineCtx = document.getElementById('lineChart');
  if (lineCtx) {
    lineChartInstance = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Patient Admissions',
          data: [120, 145, 132, 168, 155, 190, 175, 210, 198, 225, 240, 260],
          borderColor: colors.blue,
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: colors.blue,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: getChartOptions('line')
    });
  }

  // Bar Chart
  const barCtx = document.getElementById('barChart');
  if (barCtx) {
    barChartInstance = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Cardiology', 'Neurology', 'Pediatrics', 'Surgery', 'Emergency', 'Radiology'],
        datasets: [{
          label: 'Patients Treated',
          data: [320, 245, 410, 180, 290, 155],
          backgroundColor: [
            'rgba(0, 102, 204, 0.8)',
            'rgba(0, 184, 148, 0.8)',
            'rgba(103, 58, 183, 0.8)',
            'rgba(255, 152, 0, 0.8)',
            'rgba(244, 67, 54, 0.8)',
            'rgba(0, 188, 212, 0.8)'
          ],
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: getChartOptions('bar')
    });
  }

  // Pie Chart
  const pieCtx = document.getElementById('pieChart');
  if (pieCtx) {
    pieChartInstance = new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: ['Male', 'Female', 'Children', 'Elderly'],
        datasets: [{
          data: [42, 38, 12, 8],
          backgroundColor: [colors.blue, colors.green, colors.purple, colors.orange],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: colors.text, padding: 16, usePointStyle: true }
          }
        },
        cutout: '65%'
      }
    });
  }
}

function getChartOptions(type) {
  const colors = getChartColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: type !== 'bar',
        labels: { color: colors.text }
      }
    },
    scales: type !== 'pie' ? {
      x: {
        grid: { color: colors.grid },
        ticks: { color: colors.text }
      },
      y: {
        grid: { color: colors.grid },
        ticks: { color: colors.text },
        beginAtZero: true
      }
    } : undefined
  };
}

function refreshCharts() {
  if (lineChartInstance) { lineChartInstance.destroy(); lineChartInstance = null; }
  if (barChartInstance) { barChartInstance.destroy(); barChartInstance = null; }
  if (pieChartInstance) { pieChartInstance.destroy(); pieChartInstance = null; }
  initCharts();
}

// ============================================
// RENDER FUNCTIONS
// ============================================

function renderAllData() {
  renderPatients();
  renderDoctors();
  renderNurses();
  renderAppointments();
  renderDepartments();
  renderPharmacy();
  renderLaboratory();
  renderBilling();
  renderAmbulance();
  renderEmergency();
}

function renderActivities() {
  const tbody = document.getElementById('activities-table');
  tbody.innerHTML = activities.map(a => `
    <tr>
      <td>${a.activity}</td>
      <td>${a.user}</td>
      <td>${a.time}</td>
      <td><span class="badge badge-${a.status.toLowerCase() === 'warning' ? 'urgent' : a.status.toLowerCase() === 'success' ? 'completed' : 'approved'}">${a.status}</span></td>
    </tr>
  `).join('');
}

function getBadgeClass(status) {
  const map = {
    Pending: 'badge-pending', Approved: 'badge-approved', Completed: 'badge-completed',
    Cancelled: 'badge-cancelled', Paid: 'badge-paid', Available: 'badge-available',
    Busy: 'badge-busy', Critical: 'badge-critical', Urgent: 'badge-urgent',
    Processing: 'badge-processing', Dispatched: 'badge-approved', 'En Route': 'badge-processing',
    Active: 'badge-critical', Stabilized: 'badge-completed'
  };
  return map[status] || 'badge-approved';
}

// Patients
function renderPatients(filter = '', genderFilter = '') {
  const tbody = document.getElementById('patients-table-body');
  let filtered = patients;

  if (filter) {
    const q = filter.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.disease.toLowerCase().includes(q)
    );
  }
  if (genderFilter) filtered = filtered.filter(p => p.gender === genderFilter);

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.name}</td>
      <td>${p.gender}</td>
      <td>${p.age}</td>
      <td>${p.phone}</td>
      <td>${p.address}</td>
      <td>${p.disease}</td>
      <td>${p.doctor}</td>
      <td>
        <div class="action-btns">
          <button class="btn-icon btn-view" onclick="viewPatient('${p.id}')" title="View Profile"><i class="fas fa-eye"></i></button>
          <button class="btn-icon btn-edit" onclick="editPatient('${p.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-delete" onclick="deletePatient('${p.id}')" title="Delete"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function viewPatient(id) {
  const p = patients.find(x => x.id === id);
  if (!p) return;

  document.getElementById('profile-content').innerHTML = `
    <div class="text-center mb-6">
      <div class="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-hospital-blue to-hospital-green flex items-center justify-center text-white text-2xl font-bold mb-3">
        ${p.name.charAt(0)}
      </div>
      <h4 class="text-xl font-bold">${p.name}</h4>
      <p class="text-gray-500">${p.id}</p>
    </div>
    <div class="space-y-3 text-sm">
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Gender</span><span class="font-semibold">${p.gender}</span></div>
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Age</span><span class="font-semibold">${p.age} years</span></div>
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Phone</span><span class="font-semibold">${p.phone}</span></div>
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Address</span><span class="font-semibold">${p.address}</span></div>
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Disease</span><span class="font-semibold text-red-500">${p.disease}</span></div>
      <div class="flex justify-between py-2 border-b dark:border-gray-700"><span class="text-gray-500">Doctor</span><span class="font-semibold">${p.doctor}</span></div>
    </div>
    <div class="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
      <h5 class="font-semibold mb-2"><i class="fas fa-notes-medical text-hospital-blue mr-2"></i>Medical History</h5>
      <p class="text-sm text-gray-600 dark:text-gray-400">Patient diagnosed with ${p.disease}. Under treatment by ${p.doctor}. Regular follow-ups scheduled.</p>
    </div>
  `;
  openModal('profile-modal');
}

function editPatient(id) {
  const p = patients.find(x => x.id === id);
  if (!p) return;

  document.getElementById('patient-modal-title').innerHTML = '<i class="fas fa-user-injured text-hospital-blue"></i> Edit Patient';
  document.getElementById('patient-edit-id').value = id;
  document.getElementById('patient-id').value = p.id;
  document.getElementById('patient-name').value = p.name;
  document.getElementById('patient-gender').value = p.gender;
  document.getElementById('patient-age').value = p.age;
  document.getElementById('patient-phone').value = p.phone;
  document.getElementById('patient-address').value = p.address;
  document.getElementById('patient-disease').value = p.disease;
  document.getElementById('patient-doctor').value = p.doctor;
  openModal('patient-modal');
}

function deletePatient(id) {
  if (confirm('Are you sure you want to delete this patient?')) {
    patients = patients.filter(p => p.id !== id);
    renderPatients();
    showToast('Patient deleted successfully', 'success');
  }
}

// Doctors
function renderDoctors(filter = '') {
  const grid = document.getElementById('doctors-grid');
  let filtered = doctors;
  if (filter) {
    const q = filter.toLowerCase();
    filtered = filtered.filter(d => d.name.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q));
  }

  grid.innerHTML = filtered.map(d => `
    <div class="staff-card">
      <img src="${d.photo}" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop'">
      <div class="staff-card-body">
        <h4>${d.name}</h4>
        <p class="spec">${d.spec}</p>
        <div class="staff-info">
          <span><i class="fas fa-briefcase"></i> ${d.exp} years experience</span>
          <span><i class="fas fa-phone"></i> ${d.contact}</span>
          <span><i class="fas fa-circle"></i> <span class="badge ${getBadgeClass(d.availability)}">${d.availability}</span></span>
        </div>
        <div class="staff-actions">
          <button class="btn-primary text-sm py-2 px-4" onclick="openModal('appointment-modal')"><i class="fas fa-calendar-plus mr-1"></i> Book</button>
          <button class="btn-icon btn-edit" onclick="editDoctor('${d.id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteDoctor('${d.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function editDoctor(id) {
  const d = doctors.find(x => x.id === id);
  if (!d) return;
  document.getElementById('doctor-edit-id').value = id;
  document.getElementById('doctor-id').value = d.id;
  document.getElementById('doctor-name').value = d.name;
  document.getElementById('doctor-spec').value = d.spec;
  document.getElementById('doctor-exp').value = d.exp;
  document.getElementById('doctor-contact').value = d.contact;
  document.getElementById('doctor-availability').value = d.availability;
  document.getElementById('doctor-photo').value = d.photo;
  openModal('doctor-modal');
}

function deleteDoctor(id) {
  if (confirm('Delete this doctor?')) {
    doctors = doctors.filter(d => d.id !== id);
    renderDoctors();
    showToast('Doctor removed', 'success');
  }
}

// Nurses
function renderNurses(filter = '') {
  const grid = document.getElementById('nurses-grid');
  let filtered = nurses;
  if (filter) {
    const q = filter.toLowerCase();
    filtered = filtered.filter(n => n.name.toLowerCase().includes(q) || n.dept.toLowerCase().includes(q));
  }

  grid.innerHTML = filtered.map(n => `
    <div class="staff-card">
      <img src="${n.photo}" alt="${n.name}" onerror="this.src='https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop'">
      <div class="staff-card-body">
        <h4>${n.name}</h4>
        <p class="spec">${n.dept} Department</p>
        <div class="staff-info">
          <span><i class="fas fa-briefcase"></i> ${n.exp} years experience</span>
          <span><i class="fas fa-phone"></i> ${n.contact}</span>
        </div>
        <div class="staff-actions">
          <button class="btn-primary text-sm py-2 px-4"><i class="fas fa-envelope mr-1"></i> Contact</button>
          <button class="btn-icon btn-edit" onclick="editNurse('${n.id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteNurse('${n.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function editNurse(id) {
  const n = nurses.find(x => x.id === id);
  if (!n) return;
  document.getElementById('nurse-edit-id').value = id;
  document.getElementById('nurse-id').value = n.id;
  document.getElementById('nurse-name').value = n.name;
  document.getElementById('nurse-dept').value = n.dept;
  document.getElementById('nurse-exp').value = n.exp;
  document.getElementById('nurse-contact').value = n.contact;
  openModal('nurse-modal');
}

function deleteNurse(id) {
  if (confirm('Delete this nurse?')) {
    nurses = nurses.filter(n => n.id !== id);
    renderNurses();
    showToast('Nurse removed', 'success');
  }
}

// Appointments
function renderAppointments(filter = currentAppointmentFilter) {
  const tbody = document.getElementById('appointments-table-body');
  let filtered = appointments;
  if (filter !== 'all') filtered = appointments.filter(a => a.status === filter);

  tbody.innerHTML = filtered.map(a => `
    <tr>
      <td><strong>${a.id}</strong></td>
      <td>${a.patient}</td>
      <td>${a.doctor}</td>
      <td>${formatDate(a.date)}</td>
      <td>${a.time}</td>
      <td>${a.dept}</td>
      <td><span class="badge ${getBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-icon btn-edit" onclick="editAppointment('${a.id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteAppointment('${a.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function editAppointment(id) {
  const a = appointments.find(x => x.id === id);
  if (!a) return;
  document.getElementById('appointment-edit-id').value = id;
  document.getElementById('appt-patient').value = a.patient;
  document.getElementById('appt-doctor').value = a.doctor;
  document.getElementById('appt-date').value = a.date;
  document.getElementById('appt-time').value = a.time;
  document.getElementById('appt-dept').value = a.dept;
  document.getElementById('appt-status').value = a.status;
  openModal('appointment-modal');
}

function deleteAppointment(id) {
  if (confirm('Cancel this appointment?')) {
    appointments = appointments.filter(a => a.id !== id);
    renderAppointments();
    renderCalendar();
    showToast('Appointment deleted', 'success');
  }
}

// Departments
function renderDepartments() {
  const grid = document.getElementById('departments-grid');
  grid.innerHTML = departments.map(d => `
    <div class="dept-card bg-gradient-to-br ${d.gradient}">
      <i class="fas ${d.icon}"></i>
      <h4>${d.name}</h4>
      <p>${d.desc}</p>
    </div>
  `).join('');
}

// Pharmacy
function renderPharmacy() {
  const tbody = document.getElementById('pharmacy-table-body');
  const today = new Date();
  const threeMonths = new Date(today);
  threeMonths.setMonth(threeMonths.getMonth() + 3);

  let lowStock = 0, expiring = 0;

  tbody.innerHTML = medicines.map(m => {
    const expiry = new Date(m.expiry);
    const isLow = m.stock < 50;
    const isExpiring = expiry <= threeMonths;
    if (isLow) lowStock++;
    if (isExpiring) expiring++;

    const stockBadge = isLow ? 'badge-low-stock' : 'badge-in-stock';
    const stockText = isLow ? 'Low Stock' : 'In Stock';

    return `
      <tr>
        <td><strong>${m.id}</strong></td>
        <td>${m.name}</td>
        <td>${m.category}</td>
        <td>${m.stock}</td>
        <td>$${m.price.toFixed(2)}</td>
        <td>${formatDate(m.expiry)}</td>
        <td><span class="badge ${stockBadge}">${stockText}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-edit" onclick="editMedicine('${m.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn-icon btn-delete" onclick="deleteMedicine('${m.id}')"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('pharm-total').textContent = medicines.length;
  document.getElementById('pharm-low').textContent = lowStock;
  document.getElementById('pharm-expiry').textContent = expiring;
}

function editMedicine(id) {
  const m = medicines.find(x => x.id === id);
  if (!m) return;
  document.getElementById('medicine-edit-id').value = id;
  document.getElementById('med-id').value = m.id;
  document.getElementById('med-name').value = m.name;
  document.getElementById('med-category').value = m.category;
  document.getElementById('med-stock').value = m.stock;
  document.getElementById('med-price').value = m.price;
  document.getElementById('med-expiry').value = m.expiry;
  openModal('medicine-modal');
}

function deleteMedicine(id) {
  if (confirm('Delete this medicine?')) {
    medicines = medicines.filter(m => m.id !== id);
    renderPharmacy();
    showToast('Medicine removed', 'success');
  }
}

// Laboratory
function renderLaboratory() {
  const tbody = document.getElementById('lab-table-body');
  tbody.innerHTML = labTests.map(t => `
    <tr>
      <td><strong>${t.id}</strong></td>
      <td>${t.patient}</td>
      <td>${t.type}</td>
      <td>${t.doctor}</td>
      <td>${formatDate(t.date)}</td>
      <td><span class="badge ${getBadgeClass(t.status)}">${t.status}</span></td>
      <td>${t.results}</td>
      <td>
        <div class="action-btns">
          <button class="btn-icon btn-view" onclick="showToast('Report downloaded', 'success')"><i class="fas fa-download"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteLabTest('${t.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function deleteLabTest(id) {
  if (confirm('Delete this test request?')) {
    labTests = labTests.filter(t => t.id !== id);
    renderLaboratory();
    showToast('Test request deleted', 'success');
  }
}

// Billing
function renderBilling() {
  const tbody = document.getElementById('billing-table-body');
  const paid = bills.filter(b => b.status === 'Paid').length;
  const pending = bills.filter(b => b.status === 'Pending').length;

  tbody.innerHTML = bills.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.patient}</td>
      <td>${b.service}</td>
      <td>$${b.amount.toFixed(2)}</td>
      <td>${formatDate(b.date)}</td>
      <td><span class="badge ${getBadgeClass(b.status)}">${b.status}</span></td>
      <td><button class="btn-icon btn-view" onclick="downloadReceipt('${b.id}')"><i class="fas fa-receipt"></i></button></td>
      <td>
        <div class="action-btns">
          <button class="btn-icon btn-edit" onclick="editBill('${b.id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteBill('${b.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');

  document.getElementById('bill-total').textContent = bills.length;
  document.getElementById('bill-paid').textContent = paid;
  document.getElementById('bill-pending').textContent = pending;
}

function downloadReceipt(id) {
  const b = bills.find(x => x.id === id);
  if (!b) return;
  showToast(`Receipt ${id} downloaded for ${b.patient}`, 'success');
}

function editBill(id) {
  const b = bills.find(x => x.id === id);
  if (!b) return;
  document.getElementById('bill-patient').value = b.patient;
  document.getElementById('bill-service').value = b.service;
  document.getElementById('bill-amount').value = b.amount;
  document.getElementById('bill-date').value = b.date;
  document.getElementById('bill-status').value = b.status;
  openModal('bill-modal');
}

function deleteBill(id) {
  if (confirm('Delete this bill?')) {
    bills = bills.filter(b => b.id !== id);
    renderBilling();
    showToast('Bill deleted', 'success');
  }
}

// Ambulance
function renderAmbulance() {
  const tbody = document.getElementById('ambulance-table-body');
  tbody.innerHTML = ambulanceRequests.map(a => `
    <tr>
      <td><strong>${a.id}</strong></td>
      <td>${a.patient}</td>
      <td>${a.location}</td>
      <td>${a.time}</td>
      <td><span class="badge ${a.priority === 'High' ? 'badge-critical' : a.priority === 'Medium' ? 'badge-urgent' : 'badge-approved'}">${a.priority}</span></td>
      <td><span class="badge ${getBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-icon btn-view" onclick="showToast('Tracking ambulance ${a.id}...', 'info')"><i class="fas fa-map-marker-alt"></i></button>
          <button class="btn-icon btn-delete" onclick="deleteAmbulance('${a.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function deleteAmbulance(id) {
  if (confirm('Delete this request?')) {
    ambulanceRequests = ambulanceRequests.filter(a => a.id !== id);
    renderAmbulance();
    showToast('Request deleted', 'success');
  }
}

// Emergency
function renderEmergency() {
  const tbody = document.getElementById('emergency-table-body');
  const critical = emergencyCases.filter(e => e.severity === 'Critical').length;
  const urgent = emergencyCases.filter(e => e.severity === 'Urgent').length;

  tbody.innerHTML = emergencyCases.map(e => `
    <tr>
      <td><strong>${e.id}</strong></td>
      <td>${e.patient}</td>
      <td>${e.symptoms}</td>
      <td><span class="badge ${getBadgeClass(e.severity)}">${e.severity}</span></td>
      <td>${e.doctor}</td>
      <td>${e.time}</td>
      <td><span class="badge ${getBadgeClass(e.status)}">${e.status}</span></td>
      <td>
        <button class="btn-icon btn-view" onclick="showToast('Case ${e.id} details opened', 'info')"><i class="fas fa-eye"></i></button>
      </td>
    </tr>
  `).join('');

  document.getElementById('em-critical').textContent = critical;
  document.getElementById('em-urgent').textContent = urgent;
  document.getElementById('em-ambulance').textContent = 3;
  document.getElementById('em-doctors').textContent = 4;
}

// Calendar
function renderCalendar() {
  const container = document.getElementById('appointment-calendar');
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const apptDates = appointments.map(a => a.date);

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let html = dayNames.map(d => `<div class="calendar-day header">${d}</div>`).join('');

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-day other-month"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isToday = day === now.getDate();
    const hasAppt = apptDates.includes(dateStr);
    let classes = 'calendar-day';
    if (isToday) classes += ' today';
    else if (hasAppt) classes += ' has-appt';
    html += `<div class="${classes}">${day}</div>`;
  }

  container.innerHTML = html;
}

// ============================================
// FORMS
// ============================================

function initForms() {
  // Patient Form
  document.getElementById('patient-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const editId = document.getElementById('patient-edit-id').value;
    const patient = {
      id: document.getElementById('patient-id').value,
      name: document.getElementById('patient-name').value,
      gender: document.getElementById('patient-gender').value,
      age: parseInt(document.getElementById('patient-age').value),
      phone: document.getElementById('patient-phone').value,
      address: document.getElementById('patient-address').value,
      disease: document.getElementById('patient-disease').value,
      doctor: document.getElementById('patient-doctor').value
    };

    if (editId) {
      const idx = patients.findIndex(p => p.id === editId);
      if (idx !== -1) patients[idx] = patient;
      showToast('Patient updated successfully', 'success');
    } else {
      if (patients.some(p => p.id === patient.id)) {
        showToast('Patient ID already exists', 'error');
        return;
      }
      patients.push(patient);
      showToast('Patient added successfully', 'success');
    }

    e.target.reset();
    document.getElementById('patient-edit-id').value = '';
    document.getElementById('patient-modal-title').innerHTML = '<i class="fas fa-user-injured text-hospital-blue"></i> Add Patient';
    closeModal('patient-modal');
    renderPatients();
  });

  // Doctor Form
  document.getElementById('doctor-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const editId = document.getElementById('doctor-edit-id').value;
    const doctor = {
      id: document.getElementById('doctor-id').value,
      name: document.getElementById('doctor-name').value,
      spec: document.getElementById('doctor-spec').value,
      exp: parseInt(document.getElementById('doctor-exp').value),
      contact: document.getElementById('doctor-contact').value,
      availability: document.getElementById('doctor-availability').value,
      photo: document.getElementById('doctor-photo').value || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop&crop=face'
    };

    if (editId) {
      const idx = doctors.findIndex(d => d.id === editId);
      if (idx !== -1) doctors[idx] = doctor;
      showToast('Doctor updated', 'success');
    } else {
      doctors.push(doctor);
      showToast('Doctor added', 'success');
    }

    e.target.reset();
    document.getElementById('doctor-edit-id').value = '';
    closeModal('doctor-modal');
    renderDoctors();
  });

  // Nurse Form
  document.getElementById('nurse-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const editId = document.getElementById('nurse-edit-id').value;
    const nurse = {
      id: document.getElementById('nurse-id').value,
      name: document.getElementById('nurse-name').value,
      dept: document.getElementById('nurse-dept').value,
      exp: parseInt(document.getElementById('nurse-exp').value),
      contact: document.getElementById('nurse-contact').value,
      photo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop'
    };

    if (editId) {
      const idx = nurses.findIndex(n => n.id === editId);
      if (idx !== -1) nurses[idx] = nurse;
      showToast('Nurse updated', 'success');
    } else {
      nurses.push(nurse);
      showToast('Nurse added', 'success');
    }

    e.target.reset();
    document.getElementById('nurse-edit-id').value = '';
    closeModal('nurse-modal');
    renderNurses();
  });

  // Appointment Form
  document.getElementById('appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const editId = document.getElementById('appointment-edit-id').value;
    const appt = {
      id: editId || `APT${String(appointments.length + 1).padStart(3, '0')}`,
      patient: document.getElementById('appt-patient').value,
      doctor: document.getElementById('appt-doctor').value,
      date: document.getElementById('appt-date').value,
      time: document.getElementById('appt-time').value,
      dept: document.getElementById('appt-dept').value,
      status: document.getElementById('appt-status').value
    };

    if (editId) {
      const idx = appointments.findIndex(a => a.id === editId);
      if (idx !== -1) appointments[idx] = appt;
      showToast('Appointment updated', 'success');
    } else {
      appointments.push(appt);
      showToast('Appointment booked successfully', 'success');
    }

    e.target.reset();
    document.getElementById('appointment-edit-id').value = '';
    closeModal('appointment-modal');
    renderAppointments();
    renderCalendar();
  });

  // Medicine Form
  document.getElementById('medicine-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const editId = document.getElementById('medicine-edit-id').value;
    const med = {
      id: document.getElementById('med-id').value,
      name: document.getElementById('med-name').value,
      category: document.getElementById('med-category').value,
      stock: parseInt(document.getElementById('med-stock').value),
      price: parseFloat(document.getElementById('med-price').value),
      expiry: document.getElementById('med-expiry').value
    };

    if (editId) {
      const idx = medicines.findIndex(m => m.id === editId);
      if (idx !== -1) medicines[idx] = med;
      showToast('Medicine updated', 'success');
    } else {
      medicines.push(med);
      showToast('Medicine added', 'success');
    }

    e.target.reset();
    document.getElementById('medicine-edit-id').value = '';
    closeModal('medicine-modal');
    renderPharmacy();
  });

  // Lab Form
  document.getElementById('lab-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    labTests.push({
      id: `LAB${String(labTests.length + 1).padStart(3, '0')}`,
      patient: document.getElementById('lab-patient').value,
      type: document.getElementById('lab-type').value,
      doctor: document.getElementById('lab-doctor').value,
      date: document.getElementById('lab-date').value,
      status: 'Pending',
      results: 'Pending'
    });

    e.target.reset();
    closeModal('lab-modal');
    renderLaboratory();
    showToast('Lab test requested', 'success');
  });

  // Bill Form
  document.getElementById('bill-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    bills.push({
      id: `BILL${String(bills.length + 1).padStart(3, '0')}`,
      patient: document.getElementById('bill-patient').value,
      service: document.getElementById('bill-service').value,
      amount: parseFloat(document.getElementById('bill-amount').value),
      date: document.getElementById('bill-date').value,
      status: document.getElementById('bill-status').value
    });

    e.target.reset();
    closeModal('bill-modal');
    renderBilling();
    showToast('Bill created', 'success');
  });

  // Ambulance Form
  document.getElementById('ambulance-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;

    const now = new Date();
    ambulanceRequests.push({
      id: `AMB${String(ambulanceRequests.length + 1).padStart(3, '0')}`,
      patient: document.getElementById('amb-patient').value,
      location: document.getElementById('amb-location').value,
      time: now.toISOString().slice(0, 16).replace('T', ' '),
      priority: document.getElementById('amb-priority').value,
      status: 'Pending'
    });

    e.target.reset();
    closeModal('ambulance-modal');
    renderAmbulance();
    showToast('Ambulance requested', 'success');
  });

  // Settings Form
  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Settings saved successfully', 'success');
  });

  // Contact Form
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;
    e.target.reset();
    showToast('Message sent successfully! We will respond soon.', 'success');
  });

  // Appointment Filter Tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentAppointmentFilter = tab.dataset.filter;
      renderAppointments(currentAppointmentFilter);
    });
  });
}

// ============================================
// FORM VALIDATION
// ============================================

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    field.classList.remove('border-red-500');
    if (!field.value.trim()) {
      field.classList.add('border-red-500');
      valid = false;
    }
  });

  if (!valid) showToast('Please fill in all required fields', 'error');
  return valid;
}

// ============================================
// SEARCH
// ============================================

function initSearch() {
  document.getElementById('patient-search')?.addEventListener('input', (e) => {
    renderPatients(e.target.value, document.getElementById('patient-gender-filter').value);
  });

  document.getElementById('patient-gender-filter')?.addEventListener('change', (e) => {
    renderPatients(document.getElementById('patient-search').value, e.target.value);
  });

  document.getElementById('doctor-search')?.addEventListener('input', (e) => renderDoctors(e.target.value));
  document.getElementById('nurse-search')?.addEventListener('input', (e) => renderNurses(e.target.value));

  document.getElementById('global-search')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    if (q.length < 2) return;

    const patientMatch = patients.find(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    const doctorMatch = doctors.find(d => d.name.toLowerCase().includes(q));

    if (patientMatch) {
      navigateTo('patients');
      document.getElementById('patient-search').value = q;
      renderPatients(q);
      showToast(`Found patient: ${patientMatch.name}`, 'info');
    } else if (doctorMatch) {
      navigateTo('doctors');
      document.getElementById('doctor-search').value = q;
      renderDoctors(q);
      showToast(`Found doctor: ${doctorMatch.name}`, 'info');
    }
  });
}

// ============================================
// REPORTS
// ============================================

function generateReport(type) {
  const output = document.getElementById('report-output');
  const title = document.getElementById('report-title');
  const content = document.getElementById('report-content');

  const reports = {
    daily: {
      title: 'Daily Report - May 31, 2026',
      data: { patients: 48, appointments: 32, revenue: '$12,450', emergency: 7, admissions: 12, discharges: 8 }
    },
    weekly: {
      title: 'Weekly Report - May 25-31, 2026',
      data: { patients: 312, appointments: 186, revenue: '$87,200', emergency: 23, admissions: 67, discharges: 54 }
    },
    monthly: {
      title: 'Monthly Report - May 2026',
      data: { patients: 1240, appointments: 780, revenue: '$485,000', emergency: 89, admissions: 245, discharges: 218 }
    },
    annual: {
      title: 'Annual Report - 2026',
      data: { patients: 2847, appointments: 8920, revenue: '$5,820,000', emergency: 456, admissions: 1890, discharges: 1756 }
    }
  };

  const report = reports[type];
  title.textContent = report.title;

  content.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
      ${Object.entries(report.data).map(([key, val]) => `
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl text-center">
          <p class="text-sm text-gray-500 capitalize">${key.replace(/([A-Z])/g, ' $1')}</p>
          <p class="text-2xl font-bold text-hospital-blue mt-1">${val}</p>
        </div>
      `).join('')}
    </div>
    <div class="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
      <h4 class="font-semibold mb-2"><i class="fas fa-chart-line mr-2"></i>Summary</h4>
      <p class="text-sm text-gray-600 dark:text-gray-400">
        Hiiran Hospital continues to provide excellent healthcare services. 
        Patient satisfaction rate: 96%. Staff utilization: 87%. 
        Bed occupancy: 65%. All departments operating normally.
      </p>
    </div>
    <button onclick="showToast('Report exported to PDF', 'success')" class="btn-primary mt-4">
      <i class="fas fa-file-pdf mr-2"></i>Export PDF
    </button>
  `;

  output.classList.remove('hidden');
  showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated`, 'success');
}

function closeReport() {
  document.getElementById('report-output').classList.add('hidden');
}

// ============================================
// UTILITIES
// ============================================

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    showToast('Logged out successfully. Goodbye!', 'info');
    setTimeout(() => navigateTo('dashboard'), 1500);
  }
}

// Expose functions to global scope for inline onclick handlers
window.openModal = openModal;
window.closeModal = closeModal;
window.navigateTo = navigateTo;
window.viewPatient = viewPatient;
window.editPatient = editPatient;
window.deletePatient = deletePatient;
window.editDoctor = editDoctor;
window.deleteDoctor = deleteDoctor;
window.editNurse = editNurse;
window.deleteNurse = deleteNurse;
window.editAppointment = editAppointment;
window.deleteAppointment = deleteAppointment;
window.editMedicine = editMedicine;
window.deleteMedicine = deleteMedicine;
window.deleteLabTest = deleteLabTest;
window.downloadReceipt = downloadReceipt;
window.editBill = editBill;
window.deleteBill = deleteBill;
window.deleteAmbulance = deleteAmbulance;
window.generateReport = generateReport;
window.closeReport = closeReport;
