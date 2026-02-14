// Use relative URL - works with whatever port the server uses
const API_BASE = '/api';

const registerForm = document.getElementById('registerForm');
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

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!name || !email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Registering...';

    try {
        const response = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            showMessage(data.message || 'Registration successful!', 'success');
            registerForm.reset();
        } else {
            showMessage(data.message || 'Registration failed', 'error');
        }
    } catch (err) {
        showMessage('Connection failed. Make sure the server is running (npm run dev) and you opened this page via the server URL (e.g. http://localhost:3000)', 'error');
        console.error(err);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register';
    }
});
