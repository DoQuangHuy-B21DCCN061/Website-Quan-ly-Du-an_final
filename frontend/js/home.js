import { navigateTo } from './router.js';

function fetchCenters() {
    fetch("/api/centers")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("emp-center");
            if (select) {
                select.innerHTML = '<option value="">Chọn trung tâm</option>';
                data.forEach(center => {
                    select.innerHTML += `<option value="${center.id}">${center.name}</option>`;
                });
            }
        });
}

function fetchTechStacks() {
    fetch("/api/techstacks")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("emp-techstack");
            if (select) {
                select.innerHTML = '<option value="">Chọn tech stack</option>';
                if (Array.isArray(data)) {
                    data.forEach(ts => {
                        select.innerHTML += `<option value="${ts.id}">${ts.name}</option>`;
                    });
                }
            }
        });
}

document.addEventListener("DOMContentLoaded", () => {
    const content = document.getElementById("content");

    const sidebar = document.querySelector('.sidebar ul');
    if (sidebar) {
        sidebar.addEventListener('click', (e) => {
            const target = e.target.closest('a');
            if (!target) return;
            e.preventDefault();
            
            document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
            
            const menuId = target.parentElement.id;
            if (menuId === 'menu-employee') {
                target.parentElement.classList.add('active');
                loadEmployeeUI();
            }
            else if (menuId === 'menu-techstack') {
                target.parentElement.classList.add('active');
                navigateTo('techstack');
            }
            else if (menuId === 'menu-project') {
                target.parentElement.classList.add('active');
                navigateTo('project');
            }
            else if (menuId === 'menu-center') {
                target.parentElement.classList.add('active');
                loadCenterUI();
            }
            else if (menuId === 'menu-client') {
                target.parentElement.classList.add('active');
                navigateTo('client');
            }
            else if (target.textContent === 'Đăng xuất') logout();
        });
    }

    loadEmployeeUI();

    const defaultMenuItem = document.getElementById('menu-employee');
    if (defaultMenuItem) {
        defaultMenuItem.classList.add('active');
    }
});

// ---------- Quản lý nhân viên ----------
function loadEmployeeUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
            <div id="employee-manage" style="max-width:500px; margin-bottom:32px;">
                <h2 style="margin-top:0;">Quản lý nhân viên</h2>
                <button id="btn-add-employee" style="width:100%;margin-bottom:10px;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Thêm nhân viên</button>
                <div id="employee-form" style="display:none; margin-bottom:24px; border:1px solid #ccc; padding:16px; border-radius:8px; background:#f9f9f9;">
                    <h3 style="margin-top:0;">Thêm/Sửa nhân viên</h3>
                    <input type="hidden" id="emp-id">
                    <div style="margin-bottom:8px;"><input type="text" id="emp-name" placeholder="Tên" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="emp-email" placeholder="Email" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="emp-phone" placeholder="Số điện thoại" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="date" id="emp-join-date" placeholder="Ngày vào làm" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="emp-account" placeholder="Tên tài khoản" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="password" id="emp-password" placeholder="Mật khẩu" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><select id="emp-center" style="width:100%"><option value="">Chọn trung tâm</option></select></div>
                    <div style="margin-bottom:8px;"><select id="emp-techstack" multiple style="width:100%"><option value="">Chọn tech stack</option></select></div>
                    <div style="display:flex; gap:10px;">
                        <button id="save-employee" style="flex:1;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Lưu</button>
                        <button id="cancel-employee" style="flex:1;background:#6c757d;color:#fff;border:none;padding:8px 0;border-radius:4px;">Hủy</button>
                    </div>
                </div>
            </div>
            <div id="employee-list">
                <h3>Danh sách nhân viên</h3>
                <table id="employee-table" border="1" style="width:100%;border-collapse:collapse;">
                    <thead>
                        <tr><th>ID</th><th>Tên</th><th>Email</th><th>Số điện thoại</th><th>Ngày vào làm</th><th>Trung tâm</th><th>Tech Stack</th><th>Tài khoản</th><th>Hành động</th></tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
    `;
    fetchEmployees();
    document.getElementById("btn-add-employee").addEventListener("click", () => {
        document.getElementById("employee-form").style.display = "block";
        // Clear form when adding new employee
        document.getElementById("emp-id").value = "";
        document.getElementById("emp-name").value = "";
        document.getElementById("emp-email").value = "";
        document.getElementById("emp-phone").value = "";
        document.getElementById("emp-join-date").value = "";
        document.getElementById("emp-account").value = "";
        document.getElementById("emp-password").value = "";
        document.getElementById("emp-center").value = "";
        document.getElementById("emp-techstack").selectedIndex = -1;
    });
    document.getElementById("save-employee").addEventListener("click", saveEmployee);
    document.getElementById("cancel-employee").addEventListener("click", () => {
        document.getElementById("employee-form").style.display = "none";
    });
    // Thêm hàm saveEmployee
    function saveEmployee() {
        const id = document.getElementById("emp-id").value;
        const name = document.getElementById("emp-name").value.trim();
        const email = document.getElementById("emp-email").value.trim();
        const phone_number = document.getElementById("emp-phone").value.trim();
        const join_date = document.getElementById("emp-join-date").value;
        const account_username = document.getElementById("emp-account").value.trim();
        const account_password = document.getElementById("emp-password").value;
        const center_id = document.getElementById("emp-center").value;
        const tech_stack_ids = Array.from(document.getElementById("emp-techstack").selectedOptions).map(opt => opt.value);
        
        // Validation
        if (!name) {
            alert('Vui lòng nhập tên nhân viên');
            return;
        }
        
        if (!email) {
            alert('Vui lòng nhập email');
            return;
        }
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Email không hợp lệ');
            return;
        }
        
        const emp = {
            name: name,
            email: email,
            phone_number: phone_number,
            join_date: join_date,
            account: {
                username: account_username,
                password: account_password
            },
            center_id: center_id,
            tech_stack_ids: tech_stack_ids
        };
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/employees/${id}` : "/api/employees";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(emp)
        })
        .then(res => {
            if (res.ok) {
                alert(id ? 'Cập nhật nhân viên thành công' : 'Thêm nhân viên thành công');
                document.getElementById("employee-form").style.display = "none";
                // Clear form
                document.getElementById("emp-id").value = "";
                document.getElementById("emp-name").value = "";
                document.getElementById("emp-email").value = "";
                document.getElementById("emp-phone").value = "";
                document.getElementById("emp-join-date").value = "";
                document.getElementById("emp-account").value = "";
                document.getElementById("emp-password").value = "";
                document.getElementById("emp-center").value = "";
                document.getElementById("emp-techstack").selectedIndex = -1;
                fetchEmployees();
            } else {
                return res.json().then(data => {
                    throw new Error(data.message || 'Lỗi khi lưu nhân viên');
                });
            }
        })
        .catch(error => {
            console.error('Error saving employee:', error);
            alert(error.message);
        });
    }
    fetchCenters();
    fetchTechStacks();
}

function fetchEmployees() {
    fetch("/api/employees")
        .then(res => {
            if (!res.ok) {
                throw new Error('Lỗi khi tải danh sách nhân viên');
            }
            return res.json();
        })
        .then(data => {
            const tbody = document.querySelector("#employee-table tbody");
            tbody.innerHTML = "";
            if (Array.isArray(data)) {
                if (data.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="9">Không có nhân viên nào</td></tr>';
                    return;
                }
                
                data.forEach(emp => {
                    const joinDate = emp.join_date ? new Date(emp.join_date).toLocaleDateString('vi-VN') : '';
                    tbody.innerHTML += `
                        <tr>
                            <td>${emp.id}</td>
                            <td>${emp.name || ''}</td>
                            <td>${emp.email || ''}</td>
                            <td>${emp.phone_number || ''}</td>
                            <td>${joinDate}</td>
                            <td>${emp.center_name || ''}</td>
                            <td>${emp.tech_stacks ? emp.tech_stacks.join(', ') : ''}</td>
                            <td>${emp.account_name || ''}</td>
                            <td>
                                <button onclick="editEmployee(${emp.id})" style="background:#007bff;color:#fff;border:none;padding:6px 12px;border-radius:4px;cursor:pointer;margin-right:5px;">Sửa</button>
                                <button onclick="deleteEmployee(${emp.id})" style="background:#dc3545;color:#fff;border:none;padding:6px 12px;border-radius:4px;cursor:pointer;">Xóa</button>
                            </td>
                        </tr>
                    `;
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="9">Dữ liệu không hợp lệ</td></tr>';
            }
        })
        .catch(error => {
            console.error('Error fetching employees:', error);
            const tbody = document.querySelector("#employee-table tbody");
            
            let errorMessage = 'Lỗi khi tải dữ liệu';
            if (error.message.includes('Database connection failed')) {
                errorMessage = 'Lỗi kết nối database. Vui lòng kiểm tra cấu hình.';
            } else if (error.message.includes('Database tables not found')) {
                errorMessage = 'Database chưa được thiết lập. Vui lòng chạy script database.sql trước.';
            } else if (error.message.includes('Internal server error')) {
                errorMessage = 'Lỗi server. Vui lòng thử lại sau.';
            }
            
            tbody.innerHTML = `<tr><td colspan="9" style="color: red; text-align: center;">${errorMessage}</td></tr>`;
        });
}

window.editEmployee = function (id) {
    fetch(`/api/employees/${id}`)
        .then(res => res.json())
        .then(emp => {
            document.getElementById("emp-id").value = emp.id;
            document.getElementById("emp-name").value = emp.name;
            document.getElementById("emp-email").value = emp.email;
            document.getElementById("emp-phone").value = emp.phone_number;
            document.getElementById("emp-join-date").value = emp.join_date;
            document.getElementById("emp-account").value = emp.account_username || '';
            
            // Set center
            if (emp.center_id) {
                document.getElementById("emp-center").value = emp.center_id;
            }
            
            // Set tech stacks
            const techStackSelect = document.getElementById("emp-techstack");
            Array.from(techStackSelect.options).forEach(option => {
                option.selected = emp.tech_stack_ids && emp.tech_stack_ids.includes(parseInt(option.value));
            });
            
            document.getElementById("employee-form").style.display = "block";
        })
        .catch(error => {
            console.error('Error fetching employee:', error);
            alert('Lỗi khi tải thông tin nhân viên');
        });
}

window.deleteEmployee = function (id) {
    if (confirm('Bạn có chắc muốn xóa nhân viên này?')) {
        fetch(`/api/employees/${id}`, {
            method: 'DELETE'
        })
        .then(res => {
            if (res.ok) {
                alert('Xóa nhân viên thành công');
                fetchEmployees();
            } else {
                return res.json().then(data => {
                    throw new Error(data.message || 'Lỗi khi xóa nhân viên');
                });
            }
        })
        .catch(error => {
            console.error('Error deleting employee:', error);
            alert(error.message);
        });
    }
}

// ---------- Quản lý tech stack ----------
function loadTechStackUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
            <div id="tech-manage" style="max-width:500px; margin-bottom:32px;">
                <h2 style="margin-top:0;">Quản lý Tech Stack</h2>
                <button id="btn-add-tech" style="width:100%;margin-bottom:10px;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Thêm tech stack</button>
                <div id="tech-form" style="display:none; margin-bottom:24px; border:1px solid #ccc; padding:16px; border-radius:8px; background:#f9f9f9;">
                    <h3 style="margin-top:0;">Thêm/Sửa Tech Stack</h3>
                    <input type="hidden" id="tech-id">
                    <div style="margin-bottom:8px;"><input type="text" id="tech-name" placeholder="Tên" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="tech-desc" placeholder="Mô tả" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="tech-status" placeholder="Trạng thái" style="width:100%"></div>
                    <button id="save-tech" style="width:100%;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Lưu</button>
                </div>
            </div>
            <div id="tech-list">
                <h3>Danh sách Tech Stack</h3>
                <table id="tech-table" border="1" style="width:100%;border-collapse:collapse;">
                    <thead>
                        <tr><th>ID</th><th>Tên</th><th>Mô tả</th><th>Trạng thái</th><th>Hành động</th></tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
    `;
    fetchTechStacksList();
    document.getElementById("btn-add-tech").addEventListener("click", () => {
        document.getElementById("tech-form").style.display = "block";
        document.getElementById("tech-id").value = "";
        document.getElementById("tech-name").value = "";
        document.getElementById("tech-desc").value = "";
        document.getElementById("tech-status").value = "";
    });
    document.getElementById("save-tech").addEventListener("click", saveTechStack);
}

function fetchTechStacksList() {
    fetch("/api/techstacks")
        .then(res => res.json())
        .then(data => {
            const tbody = document.querySelector("#tech-table tbody");
            tbody.innerHTML = "";
            if (Array.isArray(data)) {
                data.forEach(ts => {
                    tbody.innerHTML += `
                        <tr>
                            <td>${ts.id}</td>
                            <td>${ts.name}</td>
                            <td>${ts.description}</td>
                            <td>${ts.status}</td>
                            <td>
                                <button class="btn-edit-tech" data-id="${ts.id}">Sửa</button>
                                <button class="btn-delete-tech" data-id="${ts.id}">Xóa</button>
                            </td>
                        </tr>
                    `;
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="5">Không có dữ liệu hoặc lỗi server</td></tr>';
            }
            // Gán lại event cho nút sửa/xóa
            document.querySelectorAll(".btn-edit-tech").forEach(btn => {
                btn.onclick = function () {
                    const id = this.getAttribute("data-id");
                    fetch(`/api/techstacks/${id}`)
                        .then(res => res.json())
                        .then(ts => {
                            document.getElementById("tech-form").style.display = "block";
                            document.getElementById("tech-id").value = ts.id;
                            document.getElementById("tech-name").value = ts.name;
                            document.getElementById("tech-desc").value = ts.description;
                            document.getElementById("tech-status").value = ts.status;
                            // Đảm bảo nút lưu sẽ cập nhật đúng
                            document.getElementById("save-tech").onclick = function () {
                                const updateTs = {
                                    name: document.getElementById("tech-name").value,
                                    description: document.getElementById("tech-desc").value,
                                    status: document.getElementById("tech-status").value
                                };
                                fetch(`/api/techstacks/${id}`, {
                                    method: "PUT",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify(updateTs)
                                }).then(() => {
                                    document.getElementById("tech-form").style.display = "none";
                                    fetchTechStacksList();
                                });
                            };
                        });
                };
            });
            document.querySelectorAll(".btn-delete-tech").forEach(btn => {
                btn.onclick = function () {
                    const id = this.getAttribute("data-id");
                    if (confirm("Bạn có chắc muốn xóa tech stack này?")) {
                        fetch(`/api/techstacks/${id}`, { method: "DELETE" })
                            .then(() => fetchTechStacksList());
                    }
                };
            });
        });
}

function saveTechStack() {
    const id = document.getElementById("tech-id").value;
    const ts = {
        name: document.getElementById("tech-name").value,
        description: document.getElementById("tech-desc").value,
        status: document.getElementById("tech-status").value
    };
    const method = id ? "PUT" : "POST";
    const url = id ? `/api/techstacks/${id}` : "/api/techstacks";

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ts)
    }).then(() => {
        document.getElementById("tech-form").style.display = "none";
        fetchTechStacksList();
    });
}

// Add UI for managing centers
function loadCenterUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
            <div id="center-manage" style="max-width:500px; margin-bottom:32px;">
                <h2 style="margin-top:0;">Quản lý trung tâm</h2>
                <button id="btn-add-center" style="width:100%;margin-bottom:10px;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Thêm trung tâm</button>
                <div id="center-form" style="display:none; margin-bottom:24px; border:1px solid #ccc; padding:16px; border-radius:8px; background:#f9f9f9;">
                    <h3 style="margin-top:0;">Thêm/Sửa trung tâm</h3>
                    <input type="hidden" id="center-id">
                    <div style="margin-bottom:8px;"><input type="text" id="center-name" placeholder="Tên trung tâm" style="width:100%"></div>
                    <button id="save-center" style="width:100%;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Lưu</button>
                </div>
            </div>
            <div id="center-list">
                <h3>Danh sách trung tâm</h3>
                <table id="center-table" border="1" style="width:100%;border-collapse:collapse;">
                    <thead>
                        <tr><th>ID</th><th>Tên</th><th>Hành động</th></tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
    `;
    fetchCenters();
    document.getElementById("btn-add-center").addEventListener("click", () => {
        document.getElementById("center-form").style.display = "block";
    });
    document.getElementById("save-center").addEventListener("click", saveCenter);

    function saveCenter() {
        const id = document.getElementById("center-id").value;
        const center = {
            name: document.getElementById("center-name").value
        };
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/centers/${id}` : "/api/centers";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(center)
        }).then(() => {
            document.getElementById("center-form").style.display = "none";
            fetchCenters();
        });
    }

    function fetchCenters() {
        fetch("/api/centers")
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector("#center-table tbody");
                tbody.innerHTML = "";
                if (Array.isArray(data)) {
                    data.forEach(center => {
                        tbody.innerHTML += `
                            <tr>
                                <td>${center.id}</td>
                                <td>${center.name}</td>
                                <td>
                                    <button onclick="editCenter(${center.id}, '${center.name}')">Sửa</button>
                                    <button onclick="deleteCenter(${center.id})">Xóa</button>
                                </td>
                            </tr>
                        `;
                    });
                }
            });
    }

    window.editCenter = function (id, name) {
        document.getElementById("center-id").value = id;
        document.getElementById("center-name").value = name;
        document.getElementById("center-form").style.display = "block";
    };

    window.deleteCenter = function (id) {
        fetch(`/api/centers/${id}`, { method: "DELETE" })
            .then(() => fetchCenters());
    };
}

// Add UI for managing clients
function loadClientUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
            <div id="client-manage" style="max-width:500px; margin-bottom:32px;">
                <h2 style="margin-top:0;">Quản lý khách hàng</h2>
                <button id="btn-add-client" style="width:100%;margin-bottom:10px;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Thêm khách hàng</button>
                <div id="client-form" style="display:none; margin-bottom:24px; border:1px solid #ccc; padding:16px; border-radius:8px; background:#f9f9f9;">
                    <h3 style="margin-top:0;">Thêm/Sửa khách hàng</h3>
                    <input type="hidden" id="client-id">
                    <div style="margin-bottom:8px;"><input type="text" id="client-name" placeholder="Tên khách hàng" style="width:100%"></div>
                    <div style="margin-bottom:8px;"><input type="text" id="client-email" placeholder="Email" style="width:100%"></div>
                    <button id="save-client" style="width:100%;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Lưu</button>
                </div>
            </div>
            <div id="client-list">
                <h3>Danh sách khách hàng</h3>
                <table id="client-table" border="1" style="width:100%;border-collapse:collapse;">
                    <thead>
                        <tr><th>ID</th><th>Tên</th><th>Email</th><th>Hành động</th></tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
    `;
    fetchClients();
    document.getElementById("btn-add-client").addEventListener("click", () => {
        document.getElementById("client-form").style.display = "block";
    });
    document.getElementById("save-client").addEventListener("click", saveClient);

    function saveClient() {
        const id = document.getElementById("client-id").value;
        const client = {
            name: document.getElementById("client-name").value,
            email: document.getElementById("client-email").value
        };
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/clients/${id}` : "/api/clients";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(client)
        }).then(() => {
            document.getElementById("client-form").style.display = "none";
            fetchClients();
        });
    }

    function fetchClients() {
        fetch("/api/clients")
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector("#client-table tbody");
                tbody.innerHTML = "";
                if (Array.isArray(data)) {
                    data.forEach(client => {
                        tbody.innerHTML += `
                            <tr>
                                <td>${client.id}</td>
                                <td>${client.name}</td>
                                <td>${client.email}</td>
                                <td>
                                    <button onclick="editClient(${client.id}, '${client.name}', '${client.email}')">Sửa</button>
                                    <button onclick="deleteClient(${client.id})">Xóa</button>
                                </td>
                            </tr>
                        `;
                    });
                }
            });
    }

    window.editClient = function (id, name, email) {
        document.getElementById("client-id").value = id;
        document.getElementById("client-name").value = name;
        document.getElementById("client-email").value = email;
        document.getElementById("client-form").style.display = "block";
    };

    window.deleteClient = function (id) {
        fetch(`/api/clients/${id}`, { method: "DELETE" })
            .then(() => fetchClients());
    };
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login.html';
}


