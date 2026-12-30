const button = document.getElementById('fetch_Btn')
        
button.addEventListener('click', async () => {
    try {
        const filter = document.getElementById('studentFilter').value;
        const response = await fetch(`http://localhost:3000/api/students/${filter}`);
        const students = await response.json();
        displayStudents(students, filter);
    } catch (error) {
        console.error('Error fetching students:', error);
    }
});

function displayStudents(students, filter) {
    const container = document.getElementById('students_data');
    container.innerHTML = '';

        if (filter === 'count') {
            const countDiv = document.createElement('div');
            countDiv.textContent = `Total Students: ${students}`;
            container.appendChild(countDiv);
            return;
        }
        students.forEach(student => {
            const studentDiv = document.createElement('div');
            studentDiv.textContent = `ID: ${student.id}, Name: ${student.name}, Course: ${student.course}, Status: ${student.status}`;
            container.appendChild(studentDiv);
        });
}