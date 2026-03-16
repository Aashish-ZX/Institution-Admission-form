document.addEventListener('DOMContentLoaded', function() {
    
    const personalForm = document.getElementById('personalForm');
    if (personalForm) {
        const savedPersonal = localStorage.getItem('personalData');
        if (savedPersonal) {
            const data = JSON.parse(savedPersonal);
            document.getElementById('name').value = data.name || '';
            document.getElementById('dob').value = data.dob || '';
            document.getElementById('email').value = data.email || '';
            document.getElementById('phone').value = data.phone || '';
            document.getElementById('address').value = data.address || '';
            document.getElementById('program').value = data.program || '';
            
            const radios = document.querySelectorAll('input[name="gender"]');
            radios.forEach(radio => {
                if (radio.value === data.gender) {
                    radio.checked = true;
                }
            });
        }

        personalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const selectedGender = document.querySelector('input[name="gender"]:checked');
            
            const personalData = {
                name: document.getElementById('name').value,
                dob: document.getElementById('dob').value,
                gender: selectedGender ? selectedGender.value : '',
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                program: document.getElementById('program').value
            };
            
            localStorage.setItem('personalData', JSON.stringify(personalData));
            window.location.href = 'academics.html';
        });
    }

    const academicForm = document.getElementById('academicForm');
    if (academicForm) {
        const savedAcademic = localStorage.getItem('academicData');
        if (savedAcademic) {
            const data = JSON.parse(savedAcademic);
            document.getElementById('seeSchool').value = data.seeSchool || '';
            document.getElementById('seeGpa').value = data.seeGpa || '';
            document.getElementById('seeYear').value = data.seeYear || '';
            document.getElementById('plus2College').value = data.plus2College || '';
            document.getElementById('faculty').value = data.faculty || '';
            document.getElementById('plus2Gpa').value = data.plus2Gpa || '';
            document.getElementById('plus2Year').value = data.plus2Year || '';
        }

        academicForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const personalData = JSON.parse(localStorage.getItem('personalData'));
            if (!personalData) {
                alert('Please fill personal details first');
                window.location.href = 'index.html';
                return;
            }

            const academicData = {
                seeSchool: document.getElementById('seeSchool').value,
                seeGpa: document.getElementById('seeGpa').value,
                seeYear: document.getElementById('seeYear').value,
                plus2College: document.getElementById('plus2College').value,
                faculty: document.getElementById('faculty').value,
                plus2Gpa: document.getElementById('plus2Gpa').value,
                plus2Year: document.getElementById('plus2Year').value
            };

            const completeApplication = {
                ...personalData,
                ...academicData,
                submittedAt: new Date().toLocaleString()
            };

            let applications = JSON.parse(localStorage.getItem('applications') || '[]');
            applications.push(completeApplication);
            localStorage.setItem('applications', JSON.stringify(applications));

            localStorage.removeItem('personalData');
            localStorage.removeItem('academicData');

            alert('Application submitted successfully');
            window.location.href = 'applications.html';
        });
    }

    const appList = document.getElementById('applicationList');
    if (appList) {
        displayApplications();

        document.getElementById('backBtn')?.addEventListener('click', function() {
            window.location.href = 'index.html';
        });

        document.getElementById('clearBtn')?.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete all applications?')) {
                localStorage.removeItem('applications');
                displayApplications();
            }
        });
    }

    document.getElementById('viewBtn')?.addEventListener('click', function() {
        window.location.href = 'applications.html';
    });
});

function displayApplications() {
    const appList = document.getElementById('applicationList');
    const applications = JSON.parse(localStorage.getItem('applications') || '[]');

    if (applications.length === 0) {
        appList.innerHTML = '<div class="no-data">No applications submitted yet</div>';
        return;
    }

    let html = '';
    
    applications.reverse().forEach(app => {
        html += `
            <div class="application-card">
                <div class="app-header">
                    <span class="app-name">${app.name || 'Not Provided'}</span>
                    <span class="app-program">${app.program || 'Not Provided'}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Contact:</span>
                    <span class="info-value">${app.email} | ${app.phone}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Gender DOB:</span>
                    <span class="info-value">${app.gender} | ${app.dob}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Address:</span>
                    <span class="info-value">${app.address || 'Not Provided'}</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">SEE:</span>
                    <span class="info-value">${app.seeSchool} - GPA: ${app.seeGpa} (${app.seeYear})</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Plus Two:</span>
                    <span class="info-value">${app.plus2College} - ${app.faculty} - GPA: ${app.plus2Gpa} (${app.plus2Year})</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Submitted:</span>
                    <span class="info-value">${app.submittedAt}</span>
                </div>
            </div>
        `;
    });

    appList.innerHTML = html;
}