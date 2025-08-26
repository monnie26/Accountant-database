const API_URL = 'http://localhost:5000/api/entries';
const entriesTable = document.getElementById('entriesTable');
const entryForm = document.getElementById('entryForm');
const updateBtn = document.getElementById('updateBtn');
const entryIdInput = document.getElementById('entryId');

async function fetchEntries() {
    const res = await fetch(API_URL);
    const entries = await res.json();
    entriesTable.innerHTML = '';
    entries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.date}</td>
            <td>${entry.description}</td>
            <td>${entry.type}</td>
            <td>${entry.amount}</td>
            <td>
                <button onclick="editEntry(${entry.id}, '${entry.date}', '${entry.description}', '${entry.type}', ${entry.amount})">Edit</button>
                <button onclick="deleteEntry(${entry.id})">Delete</button>
            </td>
        `;
        entriesTable.appendChild(row);
    });
}

entryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const date = document.getElementById('date').value;
    const description = document.getElementById('description').value;
    const type = document.getElementById('type').value;
    const amount = document.getElementById('amount').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, description, type, amount })
    });

    entryForm.reset();
    fetchEntries();
});

async function deleteEntry(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchEntries();
}

function editEntry(id, date, description, type, amount) {
    document.getElementById('date').value = date;
    document.getElementById('description').value = description;
    document.getElementById('type').value = type;
    document.getElementById('amount').value = amount;
    entryIdInput.value = id;
    updateBtn.style.display = 'inline';
}

updateBtn.addEventListener('click', async () => {
    const id = entryIdInput.value;
    const date = document.getElementById('date').value;
    const description = document.getElementById('description').value;
    const type = document.getElementById('type').value;
    const amount = document.getElementById('amount').value;

    await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, description, type, amount })
    });

    entryForm.reset();
    updateBtn.style.display = 'none';
    fetchEntries();
});

fetchEntries();
