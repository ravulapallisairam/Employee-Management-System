let employees = JSON.parse(localStorage.getItem('employees')) || [];

const employeeList = document.getElementById('employeeList');
const addEmployeeBtn = document.getElementById('addEmployeeBtn');

function renderEmployees() {
  employeeList.innerHTML = '';
  employees.forEach((emp, index) => {
    const row = `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.position}</td>
        <td>${emp.salary}</td>
        <td>
          <button class="action-btn" onclick="editEmployee(${index})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
    employeeList.innerHTML += row;
  });
}

addEmployeeBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const position = document.getElementById('position').value.trim();
  const salary = document.getElementById('salary').value.trim();

  if (!name || !position || !salary) {
    alert('Please fill all fields');
    return;
  }

  employees.push({ name, position, salary });
  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployees();

  document.getElementById('name').value = '';
  document.getElementById('position').value = '';
  document.getElementById('salary').value = '';
});

function editEmployee(index) {
  const emp = employees[index];
  document.getElementById('name').value = emp.name;
  document.getElementById('position').value = emp.position;
  document.getElementById('salary').value = emp.salary;
  deleteEmployee(index);
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem('employees', JSON.stringify(employees));
  renderEmployees();
}

renderEmployees();
