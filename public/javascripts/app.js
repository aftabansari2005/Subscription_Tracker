// Global Variables
let currentUser = null;
let authToken = null;
let subscriptions = [];
let currentEditingId = null;

// API Base URL
const API_BASE = 'http://localhost:5500/api/v1';

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after a short delay
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
    }, 1500);

    // Check if user is already logged in
    const token = localStorage.getItem('authToken');
    if (token) {
        authToken = token;
        showApp();
        loadUserData();
    } else {
        showAuth();
    }

    // Set up form event listeners
    setupEventListeners();
});

// Event Listeners Setup
function setupEventListeners() {
    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Subscription form
    document.getElementById('subscriptionForm').addEventListener('submit', handleSubscriptionSubmit);
    
    // Profile form
    document.getElementById('profileForm').addEventListener('submit', handleProfileUpdate);
    
    // Modal close on outside click
    document.getElementById('subscriptionModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Authentication Functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        showLoading('Signing in...');
        
        const response = await fetch(`${API_BASE}/auth/sign-in`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            authToken = data.data.token;
            currentUser = data.data.user;
            localStorage.setItem('authToken', authToken);
            
            showToast('Welcome back!', 'success');
            showApp();
            loadUserData();
        } else {
            showToast(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        showLoading('Creating account...');
        
        const response = await fetch(`${API_BASE}/auth/sign-up`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            authToken = data.data.token;
            currentUser = data.data.user;
            localStorage.setItem('authToken', authToken);
            
            showToast('Account created successfully!', 'success');
            showApp();
            loadUserData();
        } else {
            showToast(data.error || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

function logout() {
    localStorage.removeItem('authToken');
    authToken = null;
    currentUser = null;
    subscriptions = [];
    
    showToast('Logged out successfully', 'info');
    showAuth();
}

// UI Navigation Functions
function showAuth() {
    document.getElementById('auth-section').style.display = 'flex';
    document.getElementById('app-section').classList.add('hidden');
}

function showApp() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('app-section').classList.remove('hidden');
    showSection('dashboard');
}

function switchToLogin() {
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
}

function switchToRegister() {
    document.getElementById('register-form').classList.add('active');
    document.getElementById('login-form').classList.remove('active');
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(`${sectionName}-section`).classList.add('active');
    
    // Add active class to corresponding nav item
    event.target.classList.add('active');
    
    // Load section-specific data
    switch(sectionName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'subscriptions':
            loadSubscriptions();
            break;
        case 'renewals':
            loadUpcomingRenewals();
            break;
        case 'profile':
            loadProfileData();
            break;
    }
}

// Data Loading Functions
async function loadUserData() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
    }
    
    await loadSubscriptions();
    loadDashboardData();
}

async function loadSubscriptions() {
    if (!currentUser) return;
    
    try {
        const response = await fetch(`${API_BASE}/subscription/user/${currentUser.id}`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            subscriptions = data.data;
            renderSubscriptions();
            updateDashboardStats();
        }
    } catch (error) {
        console.error('Error loading subscriptions:', error);
        showToast('Failed to load subscriptions', 'error');
    }
}

async function loadDashboardData() {
    updateDashboardStats();
    renderRecentSubscriptions();
    renderSpendingChart();
}

async function loadUpcomingRenewals() {
    const days = document.getElementById('renewalFilter').value;
    
    try {
        const response = await fetch(`${API_BASE}/subscription/upcoming-renewals?days=${days}`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            renderRenewalsTimeline(data.data);
        }
    } catch (error) {
        console.error('Error loading renewals:', error);
        showToast('Failed to load upcoming renewals', 'error');
    }
}

function loadProfileData() {
    if (currentUser) {
        document.getElementById('profileName').value = currentUser.name;
        document.getElementById('profileEmail').value = currentUser.email;
    }
}

// Rendering Functions
function renderSubscriptions() {
    const grid = document.getElementById('subscriptionsGrid');
    
    if (subscriptions.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-credit-card" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3 style="color: #666; margin-bottom: 0.5rem;">No Subscriptions Yet</h3>
                <p style="color: #999;">Add your first subscription to get started!</p>
                <button onclick="showAddSubscriptionModal()" class="btn-primary" style="margin-top: 1rem; width: auto;">
                    <i class="fas fa-plus"></i> Add Subscription
                </button>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = subscriptions.map(sub => `
        <div class="subscription-card">
            <div class="subscription-header">
                <div class="subscription-name">${sub.name}</div>
                <div class="subscription-status status-${sub.status}">
                    ${sub.status}
                </div>
            </div>
            <div class="subscription-price">
                ${sub.currency} ${sub.price}
            </div>
            <div class="subscription-details">
                <div><i class="fas fa-calendar"></i> ${sub.frequency}</div>
                <div><i class="fas fa-tag"></i> ${sub.category}</div>
                <div><i class="fas fa-credit-card"></i> ${sub.paymentMethod}</div>
                <div><i class="fas fa-clock"></i> Renews: ${formatDate(sub.renewalDate)}</div>
            </div>
            <div class="subscription-actions">
                <button onclick="editSubscription('${sub._id}')" class="btn-small btn-edit">
                    <i class="fas fa-edit"></i> Edit
                </button>
                ${sub.status === 'active' ? `
                    <button onclick="cancelSubscription('${sub._id}')" class="btn-small btn-cancel">
                        <i class="fas fa-ban"></i> Cancel
                    </button>
                ` : ''}
                <button onclick="deleteSubscription('${sub._id}')" class="btn-small btn-delete">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

function renderRecentSubscriptions() {
    const container = document.getElementById('recentSubscriptionsList');
    const recent = subscriptions.slice(0, 5);
    
    if (recent.length === 0) {
        container.innerHTML = '<p style="color: #666; text-align: center;">No subscriptions yet</p>';
        return;
    }
    
    container.innerHTML = recent.map(sub => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #f1f3f4;">
            <div>
                <div style="font-weight: 600; color: #333;">${sub.name}</div>
                <div style="font-size: 0.8rem; color: #666;">${sub.category}</div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 600; color: #667eea;">${sub.currency} ${sub.price}</div>
                <div style="font-size: 0.8rem; color: #666;">${sub.frequency}</div>
            </div>
        </div>
    `).join('');
}

function renderRenewalsTimeline(renewals) {
    const timeline = document.getElementById('renewalsTimeline');
    
    if (renewals.length === 0) {
        timeline.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-calendar-check" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3 style="color: #666; margin-bottom: 0.5rem;">No Upcoming Renewals</h3>
                <p style="color: #999;">All your subscriptions are up to date!</p>
            </div>
        `;
        return;
    }
    
    timeline.innerHTML = renewals.map(renewal => `
        <div class="renewal-item">
            <div class="renewal-date">
                ${renewal.daysUntilRenewal === 0 ? 'Today' : 
                  renewal.daysUntilRenewal === 1 ? 'Tomorrow' : 
                  `${renewal.daysUntilRenewal} days`}
            </div>
            <div class="renewal-info">
                <div class="renewal-name">${renewal.name}</div>
                <div class="renewal-price">${renewal.currency} ${renewal.price} - ${renewal.frequency}</div>
            </div>
        </div>
    `).join('');
}

function renderSpendingChart() {
    const ctx = document.getElementById('spendingChart').getContext('2d');
    
    // Calculate monthly spending by category
    const categorySpending = {};
    subscriptions.forEach(sub => {
        if (sub.status === 'active') {
            const monthlyAmount = calculateMonthlyAmount(sub.price, sub.frequency);
            categorySpending[sub.category] = (categorySpending[sub.category] || 0) + monthlyAmount;
        }
    });
    
    const labels = Object.keys(categorySpending);
    const data = Object.values(categorySpending);
    const colors = [
        '#667eea', '#764ba2', '#f093fb', '#f5576c',
        '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
    ];
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateDashboardStats() {
    const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');
    const totalActive = activeSubscriptions.length;
    
    // Calculate monthly spend
    const monthlySpend = activeSubscriptions.reduce((total, sub) => {
        return total + calculateMonthlyAmount(sub.price, sub.frequency);
    }, 0);
    
    // Calculate yearly spend
    const yearlySpend = monthlySpend * 12;
    
    // Update DOM
    document.getElementById('totalSubscriptions').textContent = totalActive;
    document.getElementById('monthlySpend').textContent = `$${monthlySpend.toFixed(2)}`;
    document.getElementById('yearlySpend').textContent = `$${yearlySpend.toFixed(2)}`;
    
    // Update upcoming renewals count (placeholder for now)
    document.getElementById('upcomingRenewals').textContent = activeSubscriptions.length;
}

// Subscription Management Functions
function showAddSubscriptionModal() {
    currentEditingId = null;
    document.getElementById('modalTitle').textContent = 'Add Subscription';
    document.getElementById('subscriptionForm').reset();
    
    // Set default start date to today
    document.getElementById('subStartDate').value = new Date().toISOString().split('T')[0];
    
    document.getElementById('subscriptionModal').classList.add('active');
}

async function editSubscription(id) {
    const subscription = subscriptions.find(sub => sub._id === id);
    if (!subscription) return;
    
    currentEditingId = id;
    document.getElementById('modalTitle').textContent = 'Edit Subscription';
    
    // Populate form
    document.getElementById('subName').value = subscription.name;
    document.getElementById('subPrice').value = subscription.price;
    document.getElementById('subCurrency').value = subscription.currency;
    document.getElementById('subFrequency').value = subscription.frequency;
    document.getElementById('subCategory').value = subscription.category;
    document.getElementById('subPaymentMethod').value = subscription.paymentMethod;
    document.getElementById('subStartDate').value = subscription.startDate.split('T')[0];
    
    document.getElementById('subscriptionModal').classList.add('active');
}

async function handleSubscriptionSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('subName').value,
        price: parseFloat(document.getElementById('subPrice').value),
        currency: document.getElementById('subCurrency').value,
        frequency: document.getElementById('subFrequency').value,
        category: document.getElementById('subCategory').value,
        paymentMethod: document.getElementById('subPaymentMethod').value,
        startDate: new Date(document.getElementById('subStartDate').value).toISOString()
    };
    
    try {
        showLoading(currentEditingId ? 'Updating subscription...' : 'Creating subscription...');
        
        const url = currentEditingId ? 
            `${API_BASE}/subscription/${currentEditingId}` : 
            `${API_BASE}/subscription`;
        
        const method = currentEditingId ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast(
                currentEditingId ? 'Subscription updated successfully!' : 'Subscription created successfully!',
                'success'
            );
            closeModal();
            await loadSubscriptions();
        } else {
            showToast(data.error || 'Operation failed', 'error');
        }
    } catch (error) {
        console.error('Subscription operation error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

async function cancelSubscription(id) {
    if (!confirm('Are you sure you want to cancel this subscription?')) return;
    
    try {
        showLoading('Cancelling subscription...');
        
        const response = await fetch(`${API_BASE}/subscription/${id}/cancel`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Subscription cancelled successfully!', 'success');
            await loadSubscriptions();
        } else {
            showToast(data.error || 'Failed to cancel subscription', 'error');
        }
    } catch (error) {
        console.error('Cancel subscription error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

async function deleteSubscription(id) {
    if (!confirm('Are you sure you want to delete this subscription? This action cannot be undone.')) return;
    
    try {
        showLoading('Deleting subscription...');
        
        const response = await fetch(`${API_BASE}/subscription/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Subscription deleted successfully!', 'success');
            await loadSubscriptions();
        } else {
            showToast(data.error || 'Failed to delete subscription', 'error');
        }
    } catch (error) {
        console.error('Delete subscription error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

// Profile Management
async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    
    try {
        showLoading('Updating profile...');
        
        const response = await fetch(`${API_BASE}/users/${currentUser.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ name, email })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = { ...currentUser, name, email };
            document.getElementById('userName').textContent = name;
            showToast('Profile updated successfully!', 'success');
        } else {
            showToast(data.error || 'Failed to update profile', 'error');
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

// Utility Functions
function closeModal() {
    document.getElementById('subscriptionModal').classList.remove('active');
    currentEditingId = null;
}

function filterRenewals() {
    loadUpcomingRenewals();
}

function calculateMonthlyAmount(price, frequency) {
    switch(frequency) {
        case 'daily': return price * 30;
        case 'weekly': return price * 4.33;
        case 'monthly': return price;
        case 'yearly': return price / 12;
        default: return price;
    }
}

function formatDate(dateString) {
    return dayjs(dateString).format('MMM D, YYYY');
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const icon = toast.querySelector('.toast-icon');
    const messageEl = toast.querySelector('.toast-message');
    
    // Set icon based on type
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };
    
    icon.className = `toast-icon ${icons[type]}`;
    messageEl.textContent = message;
    
    // Remove existing type classes and add new one
    toast.className = `toast ${type}`;
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function showLoading(message = 'Loading...') {
    // You can implement a loading overlay here
    console.log(message);
}

function hideLoading() {
    // Hide loading overlay
    console.log('Loading complete');
}