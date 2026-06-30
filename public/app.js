let editMode = false;
let allProjects = [];

const user = localStorage.getItem('user') || 'User';
document.getElementById('title').innerText = `Hi, ${user}`;

function showToast() {
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1500);
}

function toggleEdit() {
  editMode = !editMode;
  renderProjects(allProjects);
}

async function loadProjects() {
  const res = await fetch('/api/projects');
  allProjects = await res.json();
  renderProjects(allProjects);
}

function renderProjects(data) {
  const container = document.getElementById('projects');
  container.innerHTML = '';

  data.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';

    if (editMode) {
      card.innerHTML = `
        <input value="${p.title}" id="title-${p.id}">
        <input value="${p.desc}" id="desc-${p.id}">
        <button onclick="saveProject(${p.id})">Save</button>
        <button onclick="deleteProject(${p.id})">Delete</button>
      `;
    } else {
      card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
    }

    container.appendChild(card);
  });
}

function filterProjects(query) {
  const filtered = allProjects.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );
  renderProjects(filtered);
}

async function saveProject(id) {
  const title = document.getElementById(`title-${id}`).value;
  const desc = document.getElementById(`desc-${id}`).value;

  await fetch(`/api/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, desc })
  });

  showToast();
  loadProjects();
}

async function deleteProject(id) {
  await fetch(`/api/projects/${id}`, { method: 'DELETE' });
  loadProjects();
}

async function addProject() {
  await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'New Project', desc: 'Edit me' })
  });

  showToast();
  loadProjects();
}

loadProjects();