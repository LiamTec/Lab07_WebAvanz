// Initialize Materialize components
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all Materialize components
    M.AutoInit();
    
    // Check authentication on protected pages
    checkAuth();
    
    // Setup date picker
    const datePickers = document.querySelectorAll('.datepicker');
    M.Datepicker.init(datePickers, {
        format: 'yyyy-mm-dd',
        maxDate: new Date(),
        yearRange: [1950, new Date().getFullYear()]
    });
});

// Check if user is authenticated
function checkAuth() {
    const token = sessionStorage.getItem('token');
    const currentPath = window.location.pathname;
    
    // Protected routes
    const protectedRoutes = ['/dashboard', '/profile', '/admin'];
    
    if (protectedRoutes.includes(currentPath)) {
        if (!token) {
            window.location.href = '/signin';
            return;
        }
        
        // Check if token is expired
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const currentTime = Math.floor(Date.now() / 1000);
            
            if (payload.exp < currentTime) {
                sessionStorage.removeItem('token');
                M.toast({html: 'Tu sesión ha expirado', classes: 'orange'});
                window.location.href = '/signin';
                return;
            }
        } catch (error) {
            sessionStorage.removeItem('token');
            window.location.href = '/signin';
            return;
        }
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('token');
    M.toast({html: 'Sesión cerrada correctamente', classes: 'green'});
    setTimeout(() => {
        window.location.href = '/signin';
    }, 1000);
}

// Format date for display
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Calculate age from birthdate
function calculateAge(birthdate) {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

// API helper functions
async function apiRequest(url, options = {}) {
    const token = sessionStorage.getItem('token');
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };
    
    const finalOptions = { ...defaultOptions, ...options };
    
    try {
        const response = await fetch(url, finalOptions);
        
        if (response.status === 401) {
            sessionStorage.removeItem('token');
            window.location.href = '/signin';
            return;
        }
        
        return response;
    } catch (error) {
        M.toast({html: 'Error de conexión', classes: 'red'});
        throw error;
    }
}

// Show loading state
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading"></div>';
    }
}

// Hide loading state
function hideLoading() {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.remove());
}