// Logique d'authentification

function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('acad_currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

function register(name, email, password) {
    const users = getUsers();
    if (users.find(u => u.email === email)) return false;
    const newUser = {
        id: Date.now(),
        name, email, password,
        role: 'member'
    };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('acad_currentUser', JSON.stringify(newUser));
    return true;
}

function logout() {
    localStorage.removeItem('acad_currentUser');
    window.location.href = 'index.html';
}

function getCurrentUser() {
    const user = localStorage.getItem('acad_currentUser');
    return user ? JSON.parse(user) : null;
}

function requireAuth(requiredRole = null) {
    const user = getCurrentUser();
    if (!user) { window.location.href = 'login.html'; return null; }
    if (requiredRole && user.role !== requiredRole && user.role !== 'admin') {
        window.location.href = 'index.html'; return null;
    }
    return user;
}

document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    document.querySelectorAll('.guest-only').forEach(el => el.style.display = user ? 'none' : '');
    document.querySelectorAll('.user-only').forEach(el => el.style.display = user ? '' : 'none');
    document.querySelectorAll('.admin-only').forEach(el => el.style.display = (user && user.role === 'admin') ? '' : 'none');
    document.querySelectorAll('.user-name-display').forEach(el => { if (user) el.textContent = user.name; });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', e => { e.preventDefault(); logout(); });
});
