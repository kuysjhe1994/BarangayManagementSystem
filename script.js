     // Initialize sample data for the prototype
        const initSampleData = () => {
            const residents = [
                { id: 1, name: 'Juan Dela Cruz', age: 45, address: '123 Maharlika St.', contact: '09171234567', email: 'juan@example.com', householdId: 'H001' },
                { id: 2, name: 'Maria Santos', age: 42, address: '123 Maharlika St.', contact: '09189876543', email: 'maria@example.com', householdId: 'H001' },
                { id: 3, name: 'Pedro Garcia', age: 65, address: '456 Mabuhay Ave.', contact: '09151112222', email: 'pedro@example.com', householdId: 'H002' },
                { id: 4, name: 'Ana Reyes', age: 30, address: '789 Bonifacio St.', contact: '09183334444', email: 'ana@example.com', householdId: 'H003' },
                { id: 5, name: 'Jose Rizal', age: 35, address: '101 Heroes Blvd.', contact: '09175556666', email: 'jose@example.com', householdId: 'H004' }
            ];
            
            const certificates = [
                { id: 1, residentId: 1, residentName: 'Juan Dela Cruz', documentType: 'Barangay Clearance', purpose: 'Employment requirement', requestDate: '2025-02-15', status: 'Released', notes: '' },
                { id: 2, residentId: 3, residentName: 'Pedro Garcia', documentType: 'Certificate of Residency', purpose: 'Senior citizen ID application', requestDate: '2025-02-18', status: 'Approved', notes: 'Ready for pickup' },
                { id: 3, residentId: 4, residentName: 'Ana Reyes', documentType: 'Certificate of Indigency', purpose: 'Medical assistance', requestDate: '2025-02-20', status: 'Requested', notes: '' },
                { id: 4, residentId: 5, residentName: 'Jose Rizal', documentType: 'Business Permit', purpose: 'Opening a sari-sari store', requestDate: '2025-02-21', status: 'Requested', notes: '' },
                { id: 5, residentId: 2, residentName: 'Maria Santos', documentType: 'Barangay Clearance', purpose: 'Bank requirement', requestDate: '2025-02-22', status: 'Requested', notes: '' }
            ];
            
            const blotterReports = [
                { id: 1, complainant: 'Juan Dela Cruz', respondent: 'Unknown Person', incidentType: 'Theft', incidentDate: '2025-02-10', location: 'Near Public Market', description: 'Cellphone snatched while walking', status: 'Open', dateReported: '2025-02-11' },
                { id: 2, complainant: 'Ana Reyes', respondent: 'Pedro Garcia', incidentType: 'Dispute', incidentDate: '2025-02-15', location: 'Boundary of properties', description: 'Argument over property boundary', status: 'In Progress', dateReported: '2025-02-15' },
                { id: 3, complainant: 'Maria Santos', respondent: 'Group of teenagers', incidentType: 'Noise Complaint', incidentDate: '2025-02-18', location: 'Street corner', description: 'Loud music during late hours', status: 'Resolved', dateReported: '2025-02-19' }
            ];
            
            const announcements = [
                { id: 1, title: 'Barangay Clean-up Drive', content: 'Join our monthly clean-up drive this Saturday from 7AM to 10AM. Please bring gloves and garbage bags. Free refreshments will be provided.', pubDate: '2025-02-20', expiryDate: '2025-02-25', important: true },
                { id: 2, title: 'Free Medical Mission', content: 'A medical mission offering free check-ups, dental services, and medicines will be held at the Barangay Hall on March 5, 2025. First come, first served basis.', pubDate: '2025-02-18', expiryDate: '2025-03-05', important: true },
                { id: 3, title: 'Water Service Interruption', content: 'Please be advised that there will be a water service interruption on February 28, 2025 from 10AM to 4PM due to pipe repairs.', pubDate: '2025-02-22', expiryDate: '2025-02-28', important: false }
            ];
            
            const users = [
                { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' },
                { id: 2, username: 'juan', password: 'juan123', role: 'resident', name: 'Juan Dela Cruz', residentId: 1 }
            ];
            
            // Initialize LocalStorage with sample data if not yet set
            if (!localStorage.getItem('bms_residents')) {
                localStorage.setItem('bms_residents', JSON.stringify(residents));
            }
            
            if (!localStorage.getItem('bms_certificates')) {
                localStorage.setItem('bms_certificates', JSON.stringify(certificates));
            }
            
            if (!localStorage.getItem('bms_blotterReports')) {
                localStorage.setItem('bms_blotterReports', JSON.stringify(blotterReports));
            }
            
            if (!localStorage.getItem('bms_announcements')) {
                localStorage.setItem('bms_announcements', JSON.stringify(announcements));
            }
            
            if (!localStorage.getItem('bms_users')) {
                localStorage.setItem('bms_users', JSON.stringify(users));
            }
        };

        // Utility functions
        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        };

        // Page navigation
        const showPage = (pageId) => {
            // Hide all pages
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.add('hidden');
            });
            
            // Show the selected page
            const page = document.getElementById(pageId + '-page');
            if (page) {
                page.classList.remove('hidden');
            }
            
            // Update active link in sidebar
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            const activeLink = document.querySelector(`.sidebar .nav-link[data-page="${pageId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        };

        // Login functionality
        const login = (username, password) => {
            const users = JSON.parse(localStorage.getItem('bms_users') || '[]');
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                // Store user session
                sessionStorage.setItem('currentUser', JSON.stringify(user));
                
                // Show appropriate interface based on role
                if (user.role === 'admin') {
                    document.getElementById('admin-sidebar').classList.remove('hidden');
                    document.getElementById('resident-sidebar').classList.add('hidden');
                    document.getElementById('user-name').textContent = user.name;
                    showPage('dashboard');
                } else {
                    document.getElementById('admin-sidebar').classList.add('hidden');
                    document.getElementById('resident-sidebar').classList.remove('hidden');
                    document.getElementById('user-name').textContent = user.name;
                    showPage('resident-dashboard');
                    loadResidentProfile(user.residentId);
                }
                
                document.getElementById('login-page').classList.add('hidden');
                document.getElementById('app-container').classList.remove('hidden');
                
                return true;
            }
            
            return false;
        };

        // Logout functionality
        const logout = () => {
            sessionStorage.removeItem('currentUser');
            document.getElementById('app-container').classList.add('hidden');
            document.getElementById('login-page').classList.remove('hidden');
        };

        // Load dashboard data
        const loadDashboard = () => {
            const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
            const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
            const blotterReports = JSON.parse(localStorage.getItem('bms_blotterReports') || '[]');
            
            // Update counts
            document.getElementById('residents-count').textContent = residents.length;
            document.getElementById('certificates-count').textContent = certificates.length;
            document.getElementById('blotter-count').textContent = blotterReports.filter(report => report.status === 'Open').length;
            
            // Load recent certificates
            const recentCertificates = certificates.sort((a, b) => new Date(b.requestDate) - new Date(a.requestDate)).slice(0, 5);
            const certificatesTable = document.getElementById('recent-certificates-table').querySelector('tbody');
            certificatesTable.innerHTML = '';
            
            if (recentCertificates.length === 0) {
                certificatesTable.innerHTML = '<tr><td colspan="4" class="text-center">No certificate requests found</td></tr>';
            } else {
                recentCertificates.forEach(cert => {
                    const statusClass = cert.status === 'Requested' ? 'status-requested' : 
                                     cert.status === 'Approved' ? 'status-approved' : 'status-released';
                    
                    certificatesTable.innerHTML += `
                        <tr>
                            <td>${cert.residentName}</td>
                            <td>${cert.documentType}</td>
                            <td>${formatDate(cert.requestDate)}</td>
                            <td><span class="status-badge ${statusClass}">${cert.status}</span></td>
                        </tr>
                    `;
                });
            }
            
            // Load recent blotter reports
            const recentBlotter = blotterReports.sort((a, b) => new Date(b.dateReported) - new Date(a.dateReported)).slice(0, 5);
            const blotterTable = document.getElementById('recent-blotter-table').querySelector('tbody');
            blotterTable.innerHTML = '';
            
            if (recentBlotter.length === 0) {
                blotterTable.innerHTML = '<tr><td colspan="4" class="text-center">No blotter reports found</td></tr>';
            } else {
                recentBlotter.forEach(report => {
                    const statusClass = report.status === 'Open' ? 'status-open' : 
                                     report.status === 'In Progress' ? 'status-in-progress' : 'status-resolved';
                    
                    blotterTable.innerHTML += `
                        <tr>
                            <td>${report.complainant}</td>
                            <td>${report.respondent}</td>
                            <td>${formatDate(report.dateReported)}</td>
                            <td><span class="status-badge ${statusClass}">${report.status}</span></td>
                        </tr>
                    `;
                });
            }
        };

        // Load residents data
        const loadResidents = () => {
            const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
            const residentsTable = document.getElementById('residents-table').querySelector('tbody');
            residentsTable.innerHTML = '';
            
            if (residents.length === 0) {
                residentsTable.innerHTML = '<tr><td colspan="6" class="text-center">No residents found</td></tr>';
            } else {
                residents.forEach(resident => {
                    residentsTable.innerHTML += `
                        <tr>
                            <td>${resident.name}</td>
                            <td>${resident.age}</td>
                            <td>${resident.address}</td>
                            <td>${resident.contact}</td>
                            <td>${resident.householdId || '-'}</td>
                            <td>
                                <button class="btn btn-sm btn-primary me-1" onclick="editResident(${resident.id})">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="deleteResident(${resident.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `;
                });
            }
        };

        // Load certificates data
        const loadCertificates = () => {
            const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
            const certificatesTable = document.getElementById('certificates-table').querySelector('tbody');
            certificatesTable.innerHTML = '';
            
            if (certificates.length === 0) {
                certificatesTable.innerHTML = '<tr><td colspan="6" class="text-center">No certificate requests found</td></tr>';
            } else {
                certificates.forEach(cert => {
                    const statusClass = cert.status === 'Requested' ? 'status-requested' : 
                                     cert.status === 'Approved' ? 'status-approved' : 'status-released';
                    
                    certificatesTable.innerHTML += `
                        <tr>
                            <td>${cert.residentName}</td>
                            <td>${cert.documentType}</td>
                            <td>${cert.purpose}</td>
                            <td>${formatDate(cert.requestDate)}</td>
                            <td><span class="status-badge ${statusClass}">${cert.status}</span></td>
                            <td>
                                <button class="btn btn-sm btn-primary" onclick="updateCertificateStatus(${cert.id})">
                                    <i class="fas fa-edit"></i>
                                </button>
                            </td>
                        </tr>
                    `;
                });
            }
        };

        // Load blotter data
        const loadBlotter = () => {
            const blotterReports = JSON.parse(localStorage.getItem('bms_blotterReports') || '[]');
            const blotterTable = document.getElementById('blotter-table').querySelector('tbody');
            blotterTable.innerHTML = '';
            
            if (blotterReports.length === 0) {
                blotterTable.innerHTML = '<tr><td colspan="6" class="text-center">No blotter reports found</td></tr>';
            } else {
                blotterReports.forEach(report => {
                    const statusClass = report.status === 'Open' ? 'status-open' : 
                                     report.status === 'In Progress' ? 'status-in-progress' : 'status-resolved';
                    
                    blotterTable.innerHTML += `
                        <tr>
                            <td>${report.complainant}</td>
                            <td>${report.respondent}</td>
                            <td>${report.incidentType}</td>
                            <td>${formatDate(report.dateReported)}</td>
                            <td><span class="status-badge ${statusClass}">${report.status}</span></td>
                            <td>
                                <button class="btn btn-sm btn-primary" onclick="editBlotterReport(${report.id})">
                                    <i class="fas fa-edit"></i>
                                </button>
                            </td>
                        </tr>
                    `;
                });
            }
        };

        // Load announcements
        const loadAnnouncements = () => {
            const announcements = JSON.parse(localStorage.getItem('bms_announcements') || '[]');
            const announcementsList = document.getElementById('announcements-list');
            announcementsList.innerHTML = '';
            
            if (announcements.length === 0) {
                announcementsList.innerHTML = '<div class="text-center py-4">No announcements found</div>';
            } else {
                const sortedAnnouncements = announcements.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
                sortedAnnouncements.forEach(announcement => {
                    announcementsList.innerHTML += `
                        <div class="announcement-card${announcement.important ? ' border-warning' : ''}">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <h5 class="mb-0">${announcement.important ? '<i class="fas fa-star text-warning me-2"></i>' : ''}${announcement.title}</h5>
                                <div>
                                    <button class="btn btn-sm btn-primary me-1" onclick="editAnnouncement(${announcement.id})">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                </div>
                            </div>
                            <p class="announcement-date">Posted on ${formatDate(announcement.pubDate)}</p>
                            <p>${announcement.content}</p>
                        </div>
                    `;
                });
            }
            
            // Also update resident announcements view
            const residentAnnouncementsList = document.getElementById('resident-announcements-list');
            residentAnnouncementsList.innerHTML = '';
            
            if (announcements.length === 0) {
                residentAnnouncementsList.innerHTML = '<div class="text-center py-4">No announcements found</div>';
            } else {
                const sortedAnnouncements = announcements.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
                sortedAnnouncements.slice(0, 3).forEach(announcement => {
                    residentAnnouncementsList.innerHTML += `
                        <div class="announcement-card${announcement.important ? ' border-warning' : ''}">
                            <h5>${announcement.important ? '<i class="fas fa-star text-warning me-2"></i>' : ''}${announcement.title}</h5>
                            <p class="announcement-date">Posted on ${formatDate(announcement.pubDate)}</p>
                            <p>${announcement.content}</p>
                        </div>
                    `;
                });
                
                if (announcements.length > 3) {
                    residentAnnouncementsList.innerHTML += `
                        <div class="text-center mt-3">
                            <a href="javascript:void(0)" class="btn btn-outline-primary" data-page="view-announcements">View All Announcements</a>
                        </div>
                    `;
                }
            }
            
            // Update resident announcements page
            const residentViewAnnouncements = document.getElementById('resident-view-announcements');
            residentViewAnnouncements.innerHTML = '';
            
            if (announcements.length === 0) {
                residentViewAnnouncements.innerHTML = '<div class="text-center py-4">No announcements found</div>';
            } else {
                const sortedAnnouncements = announcements.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
                sortedAnnouncements.forEach(announcement => {
                    residentViewAnnouncements.innerHTML += `
                        <div class="announcement-card${announcement.important ? ' border-warning' : ''}">
                            <h5>${announcement.important ? '<i class="fas fa-star text-warning me-2"></i>' : ''}${announcement.title}</h5>
                            <p class="announcement-date">Posted on ${formatDate(announcement.pubDate)}</p>
                            <p>${announcement.content}</p>
                        </div>
                    `;
                });
            }
        };

        // Resident specific functions
        const loadResidentProfile = (residentId) => {
            const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
            const resident = residents.find(r => r.id === residentId);
            
            if (resident) {
                document.getElementById('profile-name').value = resident.name;
                document.getElementById('profile-age').value = resident.age;
                document.getElementById('profile-address').value = resident.address;
                document.getElementById('profile-contact').value = resident.contact;
                document.getElementById('profile-email').value = resident.email || '';
                
                // Load household members
                const householdMembers = residents.filter(r => r.householdId === resident.householdId && r.id !== resident.id);
                const membersTable = document.getElementById('household-members-table').querySelector('tbody');
                membersTable.innerHTML = '';
                
                if (householdMembers.length === 0) {
                    membersTable.innerHTML = '<tr><td colspan="3" class="text-center">No other household members found</td></tr>';
                } else {
                    householdMembers.forEach(member => {
                        membersTable.innerHTML += `
                            <tr>
                                <td>${member.name}</td>
                                <td>${member.age}</td>
                                <td>Family Member</td>
                            </tr>
                        `;
                    });
                }
                
                // Load resident's certificate requests
                loadResidentRequests(residentId);
            }
        };

        const loadResidentRequests = (residentId) => {
            const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
            const residentCertificates = certificates.filter(c => c.residentId === residentId);
            
            const requestsTable = document.getElementById('my-requests-table').querySelector('tbody');
            requestsTable.innerHTML = '';
            
            if (residentCertificates.length === 0) {
                requestsTable.innerHTML = '<tr><td colspan="4" class="text-center">No certificate requests found</td></tr>';
            } else {
                const sortedCertificates = residentCertificates.sort((a, b) => new Date(b.requestDate) - new Date(a.requestDate));
                sortedCertificates.forEach(cert => {
                    const statusClass = cert.status === 'Requested' ? 'status-requested' : 
                                     cert.status === 'Approved' ? 'status-approved' : 'status-released';
                    
                    requestsTable.innerHTML += `
                        <tr>
                            <td>${cert.documentType}</td>
                            <td>${cert.purpose}</td>
                            <td>${formatDate(cert.requestDate)}</td>
                            <td><span class="status-badge ${statusClass}">${cert.status}</span></td>
                        </tr>
                    `;
                });
            }
        };

        // Global Functions for CRUD operations (These will be called from inline onclick events)
        window.editResident = (residentId) => {
            const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
            const resident = residents.find(r => r.id === residentId);
            
            if (resident) {
                document.getElementById('edit-resident-id').value = resident.id;
                document.getElementById('edit-resident-name').value = resident.name;
                document.getElementById('edit-resident-age').value = resident.age;
                document.getElementById('edit-resident-address').value = resident.address;
                document.getElementById('edit-resident-contact').value = resident.contact;
                document.getElementById('edit-resident-email').value = resident.email || '';
                document.getElementById('edit-resident-household').value = resident.householdId || '';
                
                const modal = new bootstrap.Modal(document.getElementById('editResidentModal'));
                modal.show();
            }
        };

        window.deleteResident = (residentId) => {
            if (confirm('Are you sure you want to delete this resident?')) {
                const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
                const updatedResidents = residents.filter(r => r.id !== residentId);
                
                localStorage.setItem('bms_residents', JSON.stringify(updatedResidents));
                loadResidents();
                loadDashboard();
                
                // Also clean up related data (certificates, user account)
                const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
                const updatedCertificates = certificates.filter(c => c.residentId !== residentId);
                localStorage.setItem('bms_certificates', JSON.stringify(updatedCertificates));
                
                const users = JSON.parse(localStorage.getItem('bms_users') || '[]');
                const updatedUsers = users.filter(u => u.role !== 'resident' || u.residentId !== residentId);
                localStorage.setItem('bms_users', JSON.stringify(updatedUsers));
            }
        };

        window.updateCertificateStatus = (certId) => {
            const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
            const certificate = certificates.find(c => c.id === certId);
            
            if (certificate) {
                document.getElementById('edit-certificate-id').value = certificate.id;
                document.getElementById('edit-certificate-resident').value = certificate.residentName;
                document.getElementById('edit-certificate-type').value = certificate.documentType;
                document.getElementById('edit-certificate-purpose').value = certificate.purpose;
                document.getElementById('edit-certificate-status').value = certificate.status;
                document.getElementById('edit-certificate-notes').value = certificate.notes || '';
                
                const modal = new bootstrap.Modal(document.getElementById('updateCertificateModal'));
                modal.show();
            }
        };

        window.editBlotterReport = (reportId) => {
            const blotterReports = JSON.parse(localStorage.getItem('bms_blotterReports') || '[]');
            const report = blotterReports.find(r => r.id === reportId);
            
            if (report) {
                document.getElementById('edit-blotter-id').value = report.id;
                document.getElementById('edit-blotter-complainant').value = report.complainant;
                document.getElementById('edit-blotter-respondent').value = report.respondent;
                document.getElementById('edit-blotter-type').value = report.incidentType;
                document.getElementById('edit-blotter-date').value = report.incidentDate;
                document.getElementById('edit-blotter-location').value = report.location;
                document.getElementById('edit-blotter-description').value = report.description;
                document.getElementById('edit-blotter-status').value = report.status;
                
                const modal = new bootstrap.Modal(document.getElementById('editBlotterModal'));
                modal.show();
            }
        };

        window.editAnnouncement = (announcementId) => {
            const announcements = JSON.parse(localStorage.getItem('bms_announcements') || '[]');
            const announcement = announcements.find(a => a.id === announcementId);
            
            if (announcement) {
                document.getElementById('edit-announcement-id').value = announcement.id;
                document.getElementById('edit-announcement-title').value = announcement.title;
                document.getElementById('edit-announcement-content').value = announcement.content;
                document.getElementById('edit-announcement-pubdate').value = announcement.pubDate;
                document.getElementById('edit-announcement-expiry').value = announcement.expiryDate || '';
                document.getElementById('edit-important-switch').checked = announcement.important;
                
                const modal = new bootstrap.Modal(document.getElementById('editAnnouncementModal'));
                modal.show();
            }
        };

        // Document ready
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize sample data
            initSampleData();
            
            // Check for existing session
            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            if (currentUser) {
                if (currentUser.role === 'admin') {
                    document.getElementById('admin-sidebar').classList.remove('hidden');
                    document.getElementById('resident-sidebar').classList.add('hidden');
                    document.getElementById('user-name').textContent = currentUser.name;
                    showPage('dashboard');
                    loadDashboard();
                } else {
                    document.getElementById('admin-sidebar').classList.add('hidden');
                    document.getElementById('resident-sidebar').classList.remove('hidden');
                    document.getElementById('user-name').textContent = currentUser.name;
                    showPage('resident-dashboard');
                    loadResidentProfile(currentUser.residentId);
                }
                
                document.getElementById('login-page').classList.add('hidden');
                document.getElementById('app-container').classList.remove('hidden');
                
                // Load announcements for everyone
                loadAnnouncements();
            }
            
            // Login form submission
            document.getElementById('login-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                
                if (login(username, password)) {
                    // Load appropriate dashboard data
                    if (JSON.parse(sessionStorage.getItem('currentUser')).role === 'admin') {
                        loadDashboard();
                        loadAnnouncements();
                    } else {
                        loadAnnouncements();
                    }
                } else {
                    alert('Invalid username or password');
                }
            });
            
            // Logout button
            document.getElementById('logout-btn').addEventListener('click', function() {
                logout();
            });
            
            // Sidebar navigation
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.addEventListener('click', function() {
                    const pageId = this.getAttribute('data-page');
                    showPage(pageId);
                    
                    // Load data based on the page
                    if (pageId === 'dashboard') {
                        loadDashboard();
                    } else if (pageId === 'residents') {
                        loadResidents();
                    } else if (pageId === 'certificates') {
                        loadCertificates();
                    } else if (pageId === 'blotter') {
                        loadBlotter();
                    } else if (pageId === 'announcements') {
                        loadAnnouncements();
                    }
                });
            });
            
            // Add Resident Form
            document.getElementById('save-resident-btn').addEventListener('click', function() {
                const form = document.getElementById('add-resident-form');
                const formData = new FormData(form);
                
                const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
                const newResident = {
                    id: residents.length > 0 ? Math.max(...residents.map(r => r.id)) + 1 : 1,
                    name: formData.get('name'),
                    age: parseInt(formData.get('age')),
                    address: formData.get('address'),
                    contact: formData.get('contact'),
                    email: formData.get('email') || null,
                    householdId: formData.get('householdId') || `H${String(residents.length + 1).padStart(3, '0')}`
                };
                
                residents.push(newResident);
                localStorage.setItem('bms_residents', JSON.stringify(residents));
                
                // Create user account if requested
                if (formData.get('createAccount')) {
                    const users = JSON.parse(localStorage.getItem('bms_users') || '[]');
                    const newUser = {
                        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
                        username: newResident.name.toLowerCase().replace(/\s+/g, '.'),
                        password: 'resident123',
                        role: 'resident',
                        name: newResident.name,
                        residentId: newResident.id
                    };
                    
                    users.push(newUser);
                    localStorage.setItem('bms_users', JSON.stringify(users));
                    
                    alert(`Account created for ${newResident.name}\nUsername: ${newUser.username}\nPassword: ${newUser.password}\n(Remind resident to change password)`);
                }
                
                loadResidents();
                loadDashboard();
                
                bootstrap.Modal.getInstance(document.getElementById('addResidentModal')).hide();
                form.reset();
            });
            
            // Update Resident Form
            document.getElementById('update-resident-btn').addEventListener('click', function() {
                const form = document.getElementById('edit-resident-form');
                const residentId = parseInt(document.getElementById('edit-resident-id').value);
                const name = document.getElementById('edit-resident-name').value;
                const age = parseInt(document.getElementById('edit-resident-age').value);
                const address = document.getElementById('edit-resident-address').value;
                const contact = document.getElementById('edit-resident-contact').value;
                const email = document.getElementById('edit-resident-email').value;
                const householdId = document.getElementById('edit-resident-household').value;
                
                const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
                const updatedResidents = residents.map(resident => {
                    if (resident.id === residentId) {
                        return {
                            ...resident,
                            name,
                            age,
                            address,
                            contact,
                            email: email || null,
                            householdId: householdId || resident.householdId
                        };
                    }
                    return resident;
                });
                
                localStorage.setItem('bms_residents', JSON.stringify(updatedResidents));
                
                // Update certificates with new name if changed
                const originalResident = residents.find(r => r.id === residentId);
                if (originalResident && originalResident.name !== name) {
                    const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
                    const updatedCertificates = certificates.map(cert => {
                        if (cert.residentId === residentId) {
                            return {
                                ...cert,
                                residentName: name
                            };
                        }
                        return cert;
                    });
                    
                    localStorage.setItem('bms_certificates', JSON.stringify(updatedCertificates));
                }
                
                loadResidents();
                loadDashboard();
                
                bootstrap.Modal.getInstance(document.getElementById('editResidentModal')).hide();
            });
            
            // Add Blotter Report Form
            document.getElementById('save-blotter-btn').addEventListener('click', function() {
                const form = document.getElementById('add-blotter-form');
                const formData = new FormData(form);
                
                const blotterReports = JSON.parse(localStorage.getItem('bms_blotterReports') || '[]');
                const today = new Date().toISOString().split('T')[0];
                
                const newReport = {
                    id: blotterReports.length > 0 ? Math.max(...blotterReports.map(r => r.id)) + 1 : 1,
                    complainant: formData.get('complainant'),
                    respondent: formData.get('respondent'),
                    incidentType: formData.get('incidentType'),
                    incidentDate: formData.get('incidentDate'),
                    location: formData.get('location'),
                    description: formData.get('description'),
                    status: 'Open',
                    dateReported: today
                };
                
                blotterReports.push(newReport);
                localStorage.setItem('bms_blotterReports', JSON.stringify(blotterReports));
                
                loadBlotter();
                loadDashboard();
                
                bootstrap.Modal.getInstance(document.getElementById('addBlotterModal')).hide();
                form.reset();
            });
            
            // Update Blotter Report Form
            document.getElementById('update-blotter-btn').addEventListener('click', function() {
                const reportId = parseInt(document.getElementById('edit-blotter-id').value);
                const complainant = document.getElementById('edit-blotter-complainant').value;
                const respondent = document.getElementById('edit-blotter-respondent').value;
                const incidentType = document.getElementById('edit-blotter-type').value;
                const incidentDate = document.getElementById('edit-blotter-date').value;
                const location = document.getElementById('edit-blotter-location').value;
                const description = document.getElementById('edit-blotter-description').value;
                const status = document.getElementById('edit-blotter-status').value;
                
                const blotterReports = JSON.parse(localStorage.getItem('bms_blotterReports') || '[]');
                const updatedReports = blotterReports.map(report => {
                    if (report.id === reportId) {
                        return {
                            ...report,
                            complainant,
                            respondent,
                            incidentType,
                            incidentDate,
                            location,
                            description,
                            status
                        };
                    }
                    return report;
                });
                
                localStorage.setItem('bms_blotterReports', JSON.stringify(updatedReports));
                
                loadBlotter();
                loadDashboard();
                
                bootstrap.Modal.getInstance(document.getElementById('editBlotterModal')).hide();
            });
            
            // Add Announcement Form
            document.getElementById('save-announcement-btn').addEventListener('click', function() {
                const form = document.getElementById('add-announcement-form');
                const formData = new FormData(form);
                
                const announcements = JSON.parse(localStorage.getItem('bms_announcements') || '[]');
                const newAnnouncement = {
                    id: announcements.length > 0 ? Math.max(...announcements.map(a => a.id)) + 1 : 1,
                    title: formData.get('title'),
                    content: formData.get('content'),
                    pubDate: formData.get('pubDate'),
                    expiryDate: formData.get('expiryDate') || null,
                    important: formData.get('important') === 'on'
                };
                
                announcements.push(newAnnouncement);
                localStorage.setItem('bms_announcements', JSON.stringify(announcements));
                
                loadAnnouncements();
                
                bootstrap.Modal.getInstance(document.getElementById('addAnnouncementModal')).hide();
                form.reset();
            });
            
            // Update Announcement Form
            document.getElementById('update-announcement-btn').addEventListener('click', function() {
                const announcementId = parseInt(document.getElementById('edit-announcement-id').value);
                const title = document.getElementById('edit-announcement-title').value;
                const content = document.getElementById('edit-announcement-content').value;
                const pubDate = document.getElementById('edit-announcement-pubdate').value;
                const expiryDate = document.getElementById('edit-announcement-expiry').value;
                const important = document.getElementById('edit-important-switch').checked;
                
                const announcements = JSON.parse(localStorage.getItem('bms_announcements') || '[]');
                const updatedAnnouncements = announcements.map(announcement => {
                    if (announcement.id === announcementId) {
                        return {
                            ...announcement,
                            title,
                            content,
                            pubDate,
                            expiryDate: expiryDate || null,
                            important
                        };
                    }
                    return announcement;
                });
                
                localStorage.setItem('bms_announcements', JSON.stringify(updatedAnnouncements));
                
                loadAnnouncements();
                
                bootstrap.Modal.getInstance(document.getElementById('editAnnouncementModal')).hide();
            });
            
            // Delete Announcement Button
            document.getElementById('delete-announcement-btn').addEventListener('click', function() {
                const announcementId = parseInt(document.getElementById('edit-announcement-id').value);
                
                if (confirm('Are you sure you want to delete this announcement?')) {
                    const announcements = JSON.parse(localStorage.getItem('bms_announcements') || '[]');
                    const updatedAnnouncements = announcements.filter(a => a.id !== announcementId);
                    
                    localStorage.setItem('bms_announcements', JSON.stringify(updatedAnnouncements));
                    
                    loadAnnouncements();
                    
                    bootstrap.Modal.getInstance(document.getElementById('editAnnouncementModal')).hide();
                }
            });
            
            // Update Profile Form (for residents)
            document.getElementById('update-profile-form').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
                if (currentUser && currentUser.role === 'resident') {
                    const residentId = currentUser.residentId;
                    const address = document.getElementById('profile-address').value;
                    const contact = document.getElementById('profile-contact').value;
                    const email = document.getElementById('profile-email').value;
                    
                    const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
                    const updatedResidents = residents.map(resident => {
                        if (resident.id === residentId) {
                            return {
                                ...resident,
                                address,
                                contact,
                                email: email || null
                            };
                        }
                        return resident;
                    });
                    
                    localStorage.setItem('bms_residents', JSON.stringify(updatedResidents));
                    alert('Profile updated successfully');
                }
            });
            
            // Request Certificate Form (for residents)
            document.getElementById('submit-request-btn').addEventListener('click', function() {
                const form = document.getElementById('request-certificate-form');
                const formData = new FormData(form);
                
                const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
                if (currentUser && currentUser.role === 'resident') {
                    const residentId = currentUser.residentId;
                    const residents = JSON.parse(localStorage.getItem('bms_residents') || '[]');
                    const resident = residents.find(r => r.id === residentId);
                    
                    if (resident) {
                        const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
                        const today = new Date().toISOString().split('T')[0];
                        
                        const newCertificate = {
                            id: certificates.length > 0 ? Math.max(...certificates.map(c => c.id)) + 1 : 1,
                            residentId: residentId,
                            residentName: resident.name,
                            documentType: formData.get('documentType'),
                            purpose: formData.get('purpose'),
                            requestDate: today,
                            status: 'Requested',
                            notes: ''
                        };
                        
                        certificates.push(newCertificate);
                        localStorage.setItem('bms_certificates', JSON.stringify(certificates));
                        
                        loadResidentRequests(residentId);
                        
                        bootstrap.Modal.getInstance(document.getElementById('requestCertificateModal')).hide();
                        form.reset();
                        
                        alert('Certificate request submitted successfully');
                    }
                }
            });
            
            // Update Certificate Status Form (for admins)
            document.getElementById('update-certificate-btn').addEventListener('click', function() {
                const certificateId = parseInt(document.getElementById('edit-certificate-id').value);
                const status = document.getElementById('edit-certificate-status').value;
                const notes = document.getElementById('edit-certificate-notes').value;
                
                const certificates = JSON.parse(localStorage.getItem('bms_certificates') || '[]');
                const updatedCertificates = certificates.map(cert => {
                    if (cert.id === certificateId) {
                        return {
                            ...cert,
                            status,
                            notes
                        };
                    }
                    return cert;
                });
                
                localStorage.setItem('bms_certificates', JSON.stringify(updatedCertificates));
                
                loadCertificates();
                loadDashboard();
                
                bootstrap.Modal.getInstance(document.getElementById('updateCertificateModal')).hide();
                alert('Certificate status updated successfully');
            });
        });