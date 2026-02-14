// Use relative URL - works with whatever port the server uses
const API_BASE = '/api';

const loginForm = document.getElementById('loginForm');
const messageEl = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');

function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message show ${type}`;
    messageEl.style.display = 'block';
}

function hideMessage() {
    messageEl.className = 'message';
    messageEl.style.display = 'none';
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            showMessage(data.message || 'Login successful!', 'success');
            loginForm.reset();
        } else {
            showMessage(data.message || 'Login failed', 'error');
        }
    } catch (err) {
        showMessage('Connection failed. Make sure the server is running and you opened this page from the server URL.', 'error');
        console.error(err);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Login';
    }
});
