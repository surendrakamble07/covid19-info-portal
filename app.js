// COVID-19 Data
const covidData = {
  global: {
    total_cases: 704078654,
    total_deaths: 6974417,
    total_recovered: 675904167,
    active_cases: 21200070
  },
  countries: [
    { name: "United States", cases: 103436829, deaths: 1127152, recovered: 100436339, active: 1873338 },
    { name: "India", cases: 44690738, deaths: 530779, recovered: 44157894, active: 2065 },
    { name: "France", cases: 38997490, deaths: 174531, recovered: 38372187, active: 450772 },
    { name: "Germany", cases: 38437756, deaths: 174979, recovered: 37700000, active: 562777 },
    { name: "Brazil", cases: 37085544, deaths: 702116, recovered: 36173194, active: 210234 }
  ]
};

const preventionGuidelines = [
  { title: "Wear a Mask", description: "Wear a well-fitted mask over nose and mouth", icon: "😷" },
  { title: "Social Distance", description: "Stay at least 6 feet away from others", icon: "↔️" },
  { title: "Wash Hands", description: "Wash hands frequently with soap for 20 seconds", icon: "🧼" },
  { title: "Get Vaccinated", description: "Get vaccinated and stay up to date on boosters", icon: "💉" }
];

const symptoms = {
  common: [
    "Fever or chills", "Cough", "Shortness of breath", "Fatigue",
    "Body aches", "Headache", "Loss of taste or smell", "Sore throat"
  ],
  serious: [
    "Difficulty breathing", "Persistent chest pain", "Confusion",
    "Inability to wake or stay awake", "Bluish lips or face"
  ]
};

const regexPatterns = {
  email: {
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    description: "Email validation pattern",
    examples: {
      valid: ["user@example.com", "test.email@domain.co.uk", "user+tag@example.org"],
      invalid: ["plainaddress", "@missingdomain.com", "missing@.com"]
    }
  },
  phone: {
    pattern: /^(\+\d{1,3}[- ]?)?\d{10}$/,
    description: "Phone number validation pattern",
    examples: {
      valid: ["+1 1234567890", "1234567890", "+91-1234567890"],
      invalid: ["123456789", "abcd567890", "+1234567890123"]
    }
  },
  password: {
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    description: "Strong password pattern (8+ chars, upper, lower, digit, special)",
    examples: {
      valid: ["Password123!", "StrongP@ss1", "MySecure#Pass9"],
      invalid: ["password", "PASSWORD", "Password123", "Pass!"]
    }
  },
  username: {
    pattern: /^[a-zA-Z][a-zA-Z0-9_]{5,19}$/,
    description: "Username pattern (6-20 chars, starts with letter)",
    examples: {
      valid: ["username", "user_123", "TestUser99"],
      invalid: ["us", "123user", "user-name", "a"]
    }
  }
};

const testingMethodologies = {
  black_box: {
    name: "Black Box Testing",
    description: "Testing without knowledge of internal code structure",
    techniques: ["Functional Testing", "Boundary Value Analysis", "Equivalence Partitioning"]
  },
  white_box: {
    name: "White Box Testing",
    description: "Testing with full knowledge of internal code structure",
    techniques: ["Statement Coverage", "Branch Coverage", "Path Coverage"]
  },
  gray_box: {
    name: "Gray Box Testing",
    description: "Combination of black box and white box testing",
    techniques: ["Integration Testing", "Penetration Testing", "Regression Testing"]
  }
};

const newsUpdates = [
  {
    title: "WHO Updates COVID-19 Guidelines",
    date: "2024-11-01",
    content: "World Health Organization releases updated guidelines for COVID-19 prevention"
  },
  {
    title: "New Variant Detection Methods",
    date: "2024-10-28",
    content: "Advanced genomic sequencing helps identify new COVID-19 variants faster"
  },
  {
    title: "Vaccination Campaign Progress",
    date: "2024-10-25",
    content: "Global vaccination efforts continue to protect communities worldwide"
  }
];

// In-memory storage (instead of localStorage)
let users = [];
let currentUser = null;
let comments = [];

// Charts
let globalChart = null;
let countryChart = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  loadHomeSection();
  loadStatisticsSection();
  loadPreventionSection();
  loadTestingSection();
  loadCommentsSection();
  initAuth();
  initContactForm();
  updateAuthUI();
});

// Navigation
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const sectionId = link.getAttribute('data-section');
      if (sectionId) {
        e.preventDefault();
        
        sections.forEach(section => section.classList.remove('active'));
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        
        document.getElementById(sectionId).classList.add('active');
        link.classList.add('active');
        
        navMenu.classList.remove('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

// Format numbers
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Animate counter
function animateCounter(element, target) {
  let current = 0;
  const increment = target / 100;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = formatNumber(target);
      clearInterval(timer);
    } else {
      element.textContent = formatNumber(Math.floor(current));
    }
  }, 20);
}

// Load Home Section
function loadHomeSection() {
  // Animate global statistics
  animateCounter(document.getElementById('globalCases'), covidData.global.total_cases);
  animateCounter(document.getElementById('globalDeaths'), covidData.global.total_deaths);
  animateCounter(document.getElementById('globalRecovered'), covidData.global.total_recovered);
  animateCounter(document.getElementById('globalActive'), covidData.global.active_cases);

  // Load news
  const newsGrid = document.getElementById('newsGrid');
  newsUpdates.forEach(news => {
    const newsCard = document.createElement('div');
    newsCard.className = 'news-card';
    newsCard.innerHTML = `
      <div class="news-date">${news.date}</div>
      <h3 class="news-title">${news.title}</h3>
      <p class="news-content">${news.content}</p>
    `;
    newsGrid.appendChild(newsCard);
  });

  // Load prevention guidelines preview
  const guidelinesGrid = document.getElementById('guidelinesGrid');
  preventionGuidelines.forEach(guideline => {
    const guidelineCard = document.createElement('div');
    guidelineCard.className = 'guideline-card';
    guidelineCard.innerHTML = `
      <div class="guideline-icon">${guideline.icon}</div>
      <h4 class="guideline-title">${guideline.title}</h4>
      <p class="guideline-description">${guideline.description}</p>
    `;
    guidelinesGrid.appendChild(guidelineCard);
  });
}

// Load Statistics Section
function loadStatisticsSection() {
  // Load country table
  const tbody = document.querySelector('#countryTable tbody');
  covidData.countries.forEach(country => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${country.name}</strong></td>
      <td>${formatNumber(country.cases)}</td>
      <td>${formatNumber(country.deaths)}</td>
      <td>${formatNumber(country.recovered)}</td>
      <td>${formatNumber(country.active)}</td>
    `;
    tbody.appendChild(row);
  });

  // Create global chart
  const globalCtx = document.getElementById('globalChart').getContext('2d');
  globalChart = new Chart(globalCtx, {
    type: 'doughnut',
    data: {
      labels: ['Recovered', 'Active Cases', 'Deaths'],
      datasets: [{
        data: [
          covidData.global.total_recovered,
          covidData.global.active_cases,
          covidData.global.total_deaths
        ],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        },
        title: {
          display: true,
          text: 'Global COVID-19 Distribution'
        }
      }
    }
  });

  // Create country comparison chart
  const countryCtx = document.getElementById('countryChart').getContext('2d');
  countryChart = new Chart(countryCtx, {
    type: 'bar',
    data: {
      labels: covidData.countries.map(c => c.name),
      datasets: [
        {
          label: 'Total Cases',
          data: covidData.countries.map(c => c.cases),
          backgroundColor: '#1FB8CD'
        },
        {
          label: 'Deaths',
          data: covidData.countries.map(c => c.deaths),
          backgroundColor: '#B4413C'
        },
        {
          label: 'Recovered',
          data: covidData.countries.map(c => c.recovered),
          backgroundColor: '#D2BA4C'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Country-wise COVID-19 Statistics Comparison'
        },
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// Load Prevention Section
function loadPreventionSection() {
  const preventionDetails = document.getElementById('preventionDetails');
  preventionGuidelines.forEach(guideline => {
    const card = document.createElement('div');
    card.className = 'guideline-card';
    card.innerHTML = `
      <div class="guideline-icon">${guideline.icon}</div>
      <h4 class="guideline-title">${guideline.title}</h4>
      <p class="guideline-description">${guideline.description}</p>
    `;
    preventionDetails.appendChild(card);
  });

  // Load symptoms
  const commonSymptomsList = document.getElementById('commonSymptoms');
  symptoms.common.forEach(symptom => {
    const li = document.createElement('li');
    li.textContent = symptom;
    commonSymptomsList.appendChild(li);
  });

  const seriousSymptomsList = document.getElementById('seriousSymptoms');
  symptoms.serious.forEach(symptom => {
    const li = document.createElement('li');
    li.textContent = symptom;
    seriousSymptomsList.appendChild(li);
  });
}

// Load Testing Section
function loadTestingSection() {
  // Load methodologies
  const methodologyGrid = document.getElementById('methodologyGrid');
  Object.values(testingMethodologies).forEach(method => {
    const card = document.createElement('div');
    card.className = 'methodology-card';
    const techniquesList = method.techniques.map(t => `<li>${t}</li>`).join('');
    card.innerHTML = `
      <h4>${method.name}</h4>
      <p>${method.description}</p>
      <ul>${techniquesList}</ul>
    `;
    methodologyGrid.appendChild(card);
  });

  // Initialize regex tester
  const regexType = document.getElementById('regexType');
  const testInput = document.getElementById('testInput');
  const testRegexBtn = document.getElementById('testRegex');
  const testResult = document.getElementById('testResult');

  function updateRegexInfo() {
    const type = regexType.value;
    const pattern = regexPatterns[type];
    const regexInfo = document.getElementById('regexInfo');
    
    regexInfo.innerHTML = `
      <h4>Pattern Type: ${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
      <p>${pattern.description}</p>
      <p><strong>Pattern:</strong> <code class="regex-pattern">${pattern.pattern.toString()}</code></p>
    `;

    // Update examples
    const validExamples = document.getElementById('validExamples');
    const invalidExamples = document.getElementById('invalidExamples');
    
    validExamples.innerHTML = pattern.examples.valid.map(ex => `<li>${ex}</li>`).join('');
    invalidExamples.innerHTML = pattern.examples.invalid.map(ex => `<li>${ex}</li>`).join('');
  }

  regexType.addEventListener('change', updateRegexInfo);
  updateRegexInfo();

  testRegexBtn.addEventListener('click', () => {
    const type = regexType.value;
    const pattern = regexPatterns[type];
    const value = testInput.value.trim();

    if (!value) {
      testResult.className = 'test-result show invalid';
      testResult.textContent = 'Please enter a value to test';
      return;
    }

    const isValid = pattern.pattern.test(value);
    testResult.className = `test-result show ${isValid ? 'valid' : 'invalid'}`;
    testResult.innerHTML = isValid 
      ? `✓ Valid ${type}: "${value}"` 
      : `✗ Invalid ${type}: "${value}"`;
  });

  testInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      testRegexBtn.click();
    }
  });
}

// Load Comments Section
function loadCommentsSection() {
  renderComments();

  document.getElementById('loginLinkComment').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('authLink').click();
  });
}

function renderComments() {
  const commentsList = document.getElementById('commentsList');
  const commentFormContainer = document.getElementById('commentFormContainer');

  if (currentUser) {
    commentFormContainer.innerHTML = `
      <h3 style="margin-bottom: var(--space-16); color: var(--color-text);">Leave a Comment</h3>
      <form id="commentForm">
        <div class="form-group">
          <label class="form-label">Your Comment *</label>
          <textarea class="form-control" id="commentText" rows="4" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Post Comment</button>
      </form>
    `;

    document.getElementById('commentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('commentText').value.trim();
      
      if (text) {
        comments.unshift({
          author: currentUser.username,
          text: text,
          date: new Date().toLocaleDateString()
        });
        document.getElementById('commentText').value = '';
        renderComments();
      }
    });
  } else {
    commentFormContainer.innerHTML = `
      <p class="info-message">Please <a href="#" id="loginLinkComment">login</a> to leave a comment.</p>
    `;
    document.getElementById('loginLinkComment').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('authLink').click();
    });
  }

  commentsList.innerHTML = comments.length > 0 
    ? comments.map(comment => `
        <div class="comment-card">
          <div class="comment-header">
            <span class="comment-author">${comment.author}</span>
            <span class="comment-date">${comment.date}</span>
          </div>
          <p class="comment-content">${comment.text}</p>
        </div>
      `).join('')
    : '<p style="text-align: center; color: var(--color-text-secondary);">No comments yet. Be the first to comment!</p>';
}

// Authentication
function initAuth() {
  const authModal = document.getElementById('authModal');
  const authLink = document.getElementById('authLink');
  const modalClose = document.getElementById('modalClose');
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const userProfile = document.getElementById('userProfile');

  authLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentUser) {
      showProfile();
    } else {
      showLoginForm();
    }
    authModal.classList.add('show');
  });

  modalClose.addEventListener('click', () => {
    authModal.classList.remove('show');
  });

  window.addEventListener('click', (e) => {
    if (e.target === authModal) {
      authModal.classList.remove('show');
    }
  });

  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    showRegisterForm();
  });

  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginForm();
  });

  function showLoginForm() {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    userProfile.style.display = 'none';
  }

  function showRegisterForm() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    userProfile.style.display = 'none';
  }

  function showProfile() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'none';
    userProfile.style.display = 'block';
    
    document.getElementById('profileInfo').innerHTML = `
      <p><strong>Username:</strong> ${currentUser.username}</p>
      <p><strong>Email:</strong> ${currentUser.email}</p>
      <p><strong>Phone:</strong> ${currentUser.phone}</p>
    `;
  }

  // Login form submission
  document.getElementById('loginFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => 
      (u.username === username || u.email === username) && u.password === password
    );

    if (user) {
      currentUser = user;
      updateAuthUI();
      authModal.classList.remove('show');
      renderComments();
      alert('Login successful!');
    } else {
      document.getElementById('loginUsernameError').textContent = 'Invalid credentials';
    }
  });

  // Registration form submission
  document.getElementById('registerFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

    let hasError = false;

    // Validate username
    if (!regexPatterns.username.pattern.test(username)) {
      document.getElementById('regUsernameError').textContent = 'Invalid username format';
      hasError = true;
    } else if (users.some(u => u.username === username)) {
      document.getElementById('regUsernameError').textContent = 'Username already exists';
      hasError = true;
    }

    // Validate email
    if (!regexPatterns.email.pattern.test(email)) {
      document.getElementById('regEmailError').textContent = 'Invalid email format';
      hasError = true;
    } else if (users.some(u => u.email === email)) {
      document.getElementById('regEmailError').textContent = 'Email already registered';
      hasError = true;
    }

    // Validate phone
    if (!regexPatterns.phone.pattern.test(phone)) {
      document.getElementById('regPhoneError').textContent = 'Invalid phone number format';
      hasError = true;
    }

    // Validate password
    if (!regexPatterns.password.pattern.test(password)) {
      document.getElementById('regPasswordError').textContent = 'Password must be 8+ chars with upper, lower, digit, and special character';
      hasError = true;
    }

    // Validate confirm password
    if (password !== confirmPassword) {
      document.getElementById('regConfirmPasswordError').textContent = 'Passwords do not match';
      hasError = true;
    }

    if (!hasError) {
      users.push({ username, email, phone, password });
      alert('Registration successful! Please login.');
      showLoginForm();
      document.getElementById('registerFormElement').reset();
    }
  });

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    currentUser = null;
    updateAuthUI();
    authModal.classList.remove('show');
    renderComments();
    alert('Logged out successfully!');
  });
}

function updateAuthUI() {
  const authLink = document.getElementById('authLink');
  if (currentUser) {
    authLink.textContent = currentUser.username;
  } else {
    authLink.textContent = 'Login';
  }
}

// Contact Form
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const successMessage = document.getElementById('contactSuccessMessage');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    // Clear previous errors
    document.querySelectorAll('#contactForm .error-message').forEach(el => el.textContent = '');

    let hasError = false;

    if (name.length < 2) {
      document.getElementById('contactNameError').textContent = 'Name must be at least 2 characters';
      hasError = true;
    }

    if (!regexPatterns.email.pattern.test(email)) {
      document.getElementById('contactEmailError').textContent = 'Invalid email format';
      hasError = true;
    }

    if (subject.length < 5) {
      document.getElementById('contactSubjectError').textContent = 'Subject must be at least 5 characters';
      hasError = true;
    }

    if (message.length < 10) {
      document.getElementById('contactMessageError').textContent = 'Message must be at least 10 characters';
      hasError = true;
    }

    if (!hasError) {
      successMessage.innerHTML = `
        <strong>Thank you!</strong> Your message has been sent successfully. We'll get back to you soon.
      `;
      successMessage.style.display = 'block';
      contactForm.reset();
      
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 5000);
    }
  });
}