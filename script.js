// Form validation and navigation
const form = document.getElementById('applicationForm');
const progressFill = document.getElementById('progressFill');
const progressSteps = document.querySelectorAll('.progress-steps .step');

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    setupFormListeners();
    setupAnnualIncomeCalculation();
    updateProgressBar(1);
    setupMobileMenu();
});

// Setup mobile hamburger menu
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);

            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Setup form event listeners
function setupFormListeners() {
    const monthlyIncomeInput = document.getElementById('monthlyIncome');
    
    if (monthlyIncomeInput) {
        monthlyIncomeInput.addEventListener('input', function() {
            // Remove any non-numeric characters for calculation
            const cleanValue = this.value.replace(/[^0-9.]/g, '');
            const monthlyIncome = parseFloat(cleanValue) || 0;
            const annualIncome = monthlyIncome * 12;
            
            // Update annual income field
            const annualIncomeField = document.getElementById('annualIncome');
            if (annualIncomeField) {
                annualIncomeField.value = annualIncome > 0 ? annualIncome.toLocaleString('en-IN') : '';
            }
        });
    }

    // Add smooth scroll to form
    const navLinks = document.querySelectorAll('a[href="#apply"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Calculate annual income automatically
function setupAnnualIncomeCalculation() {
    // This is now handled in setupFormListeners for better synchronization
}

// Handle step navigation
function nextStep(currentStep) {
    if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
    }
}

function prevStep(currentStep) {
    goToStep(currentStep - 1);
}

function goToStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });

    // Show target step
    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
        updateProgressBar(stepNumber);
        
        // Scroll to form
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

// Update progress bar
function updateProgressBar(stepNumber) {
    const percentage = (stepNumber / 4) * 100;
    progressFill.style.width = percentage + '%';

    progressSteps.forEach((step, index) => {
        if (index + 1 <= stepNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Validate each step
function validateStep(stepNumber) {
    let isValid = true;
    clearErrorMessages();

    switch (stepNumber) {
        case 1:
            isValid = validatePersonalInfo();
            break;
        case 2:
            isValid = validateAddressInfo();
            break;
        case 3:
            isValid = validateEmploymentInfo();
            break;
        case 4:
            isValid = validatePreferences();
            break;
    }

    return isValid;
}

// Validate Personal Information
function validatePersonalInfo() {
    let isValid = true;

    // Full Name validation
    const fullName = document.getElementById('fullName').value.trim();
    if (!fullName) {
        showError('nameError', 'Full name is required');
        isValid = false;
    } else if (fullName.length < 3) {
        showError('nameError', 'Name must be at least 3 characters');
        isValid = false;
    } else if (!/^[a-zA-Z\s]*$/.test(fullName)) {
        showError('nameError', 'Name can only contain letters');
        isValid = false;
    }

    // Email validation
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Phone validation
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        showError('phoneError', 'Mobile number is required');
        isValid = false;
    } else if (!/^[0-9]{10}$/.test(phone)) {
        showError('phoneError', 'Mobile number must be 10 digits');
        isValid = false;
    }

    // Date of Birth validation
    const dob = document.getElementById('dob').value;
    if (!dob) {
        showError('dobError', 'Date of birth is required');
        isValid = false;
    } else {
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        if (age < 21) {
            showError('dobError', 'You must be at least 21 years old');
            isValid = false;
        } else if (age > 75) {
            showError('dobError', 'Please check your date of birth');
            isValid = false;
        }
    }

    // Gender validation
    const gender = document.getElementById('gender').value;
    if (!gender) {
        showError('genderError', 'Please select gender');
        isValid = false;
    }

    // PAN validation
    const pan = document.getElementById('panNumber').value.trim().toUpperCase();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!pan) {
        showError('panError', 'PAN number is required');
        isValid = false;
    } else if (!panRegex.test(pan)) {
        showError('panError', 'PAN format is invalid (e.g., ABCDE1234F)');
        isValid = false;
    }

    return isValid;
}

// Validate Address Information
function validateAddressInfo() {
    let isValid = true;

    // Address validation
    const address = document.getElementById('address').value.trim();
    if (!address) {
        showError('addressError', 'Address is required');
        isValid = false;
    } else if (address.length < 5) {
        showError('addressError', 'Please enter a complete address');
        isValid = false;
    }

    // City validation
    const city = document.getElementById('city').value.trim();
    if (!city) {
        showError('cityError', 'City is required');
        isValid = false;
    }

    // State validation
    const state = document.getElementById('state').value.trim();
    if (!state) {
        showError('stateError', 'State is required');
        isValid = false;
    }

    // Pincode validation
    const pincode = document.getElementById('pincode').value.trim();
    if (!pincode) {
        showError('pincodeError', 'Pincode is required');
        isValid = false;
    } else if (!/^[0-9]{6}$/.test(pincode)) {
        showError('pincodeError', 'Pincode must be 6 digits');
        isValid = false;
    }

    return isValid;
}

// Validate Employment Information
function validateEmploymentInfo() {
    let isValid = true;

    // Employment Type validation
    const employmentType = document.getElementById('employmentType').value;
    if (!employmentType) {
        showError('employmentError', 'Please select employment type');
        isValid = false;
    }

    // Company Name validation
    const companyName = document.getElementById('companyName').value.trim();
    if (!companyName) {
        showError('companyError', 'Company name is required');
        isValid = false;
    }

    // Designation validation
    const designation = document.getElementById('designation').value.trim();
    if (!designation) {
        showError('designationError', 'Designation is required');
        isValid = false;
    }

    // Monthly Income validation
    const monthlyIncome = document.getElementById('monthlyIncome').value;
    if (!monthlyIncome) {
        showError('incomeError', 'Monthly income is required');
        isValid = false;
    } else if (parseFloat(monthlyIncome) < 10000) {
        showError('incomeError', 'Monthly income must be at least ₹10,000');
        isValid = false;
    }

    return isValid;
}

// Validate Preferences
function validatePreferences() {
    let isValid = true;

    // Card variant validation
    const cardVariant = document.getElementById('cardVariant').value;
    if (!cardVariant) {
        showError('cardVariantError', 'Please select a card variant');
        isValid = false;
    }

    // Card delivery city validation
    const cardDelivery = document.getElementById('cardDelivery').value.trim();
    if (!cardDelivery) {
        showError('cardDeliveryError', 'Please enter delivery city');
        isValid = false;
    }

    // Terms and conditions
    const terms = document.getElementById('terms').checked;
    if (!terms) {
        showError('termsError', 'Please accept terms and conditions');
        isValid = false;
    }

    // Privacy policy
    const privacy = document.getElementById('privacy').checked;
    if (!privacy) {
        showError('privacyError', 'Please accept privacy policy');
        isValid = false;
    }

    return isValid;
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Find parent form group and add error class
        const inputElement = errorElement.closest('.form-group');
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }
}

// Clear all error messages
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(elem => {
        elem.textContent = '';
        elem.style.display = 'none';
    });

    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error');
    });
}

// Handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (validateStep(4)) {
        // Gather form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            dob: document.getElementById('dob').value,
            pan: document.getElementById('panNumber').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            cardVariant: document.getElementById('cardVariant').value,
            monthlyIncome: document.getElementById('monthlyIncome').value,
            newsletter: document.getElementById('newsletter').checked,
            applicationDate: new Date().toLocaleDateString('en-IN'),
            applicationTime: new Date().toLocaleTimeString('en-IN')
        };

        // Generate reference ID
        const refId = generateReferenceId();

        // Log data (in real scenario, this would be sent to server)
        console.log('Application Data:', formData);

        // Show success message
        showSuccessMessage(refId, formData);
    }
});

// Generate Reference ID
function generateReferenceId() {
    const timestamp = new Date().getTime();
    const random = Math.floor(Math.random() * 100000);
    return `HDFC${timestamp}${random}`.substring(0, 16);
}

// Show success message
function showSuccessMessage(refId, formData) {
    // Hide form steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });

    // Show success step
    const successStep = document.getElementById('successStep');
    successStep.style.display = 'block';
    successStep.classList.add('active');

    // Set reference ID
    document.getElementById('refId').textContent = refId;

    // Update progress to 100%
    progressFill.style.width = '100%';

    // Scroll to success message
    form.scrollIntoView({ behavior: 'smooth' });

    // In a real application, you would send the data to your server here
    // Example:
    // fetch('/api/apply-card', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData)
    // })
}

// Reset form
function resetForm() {
    form.reset();
    document.getElementById('successStep').style.display = 'none';
    goToStep(1);
    clearErrorMessages();
}

// FAQ Toggle functionality
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current FAQ
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Format input values (removed - causes issues with calculation)

// PAN auto-uppercase
document.getElementById('panNumber').addEventListener('input', function() {
    this.value = this.value.toUpperCase();
});

// Phone number auto-format
document.getElementById('phone').addEventListener('input', function() {
    let value = this.value.replace(/[^0-9]/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }
    this.value = value;
});

// Pincode validation (only numbers)
document.getElementById('pincode').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe card elements for animation
document.querySelectorAll('.card-variant, .benefit-item, .faq-item').forEach(elem => {
    elem.style.opacity = '0';
    elem.style.transform = 'translateY(20px)';
    elem.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(elem);
});

// Mobile menu handling (if needed)
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
});

// Add input validation for email in real-time
document.getElementById('email').addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = this.value.trim();
    
    if (email && !emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
    }
});

// Validate phone number in real-time
document.getElementById('phone').addEventListener('blur', function() {
    const phone = this.value.trim();
    
    if (phone && !/^[0-9]{10}$/.test(phone)) {
        showError('phoneError', 'Mobile number must be 10 digits');
    }
});

// Dynamic PAN validation
document.getElementById('panNumber').addEventListener('blur', function() {
    const pan = this.value.trim().toUpperCase();
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    
    if (pan && !panRegex.test(pan)) {
        showError('panError', 'Invalid PAN format (e.g., ABCDE1234F)');
    }
});
