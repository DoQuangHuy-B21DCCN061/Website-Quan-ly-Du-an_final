export function loadEmployeeUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="display:flex; align-items:flex-start;">
        <div style="flex:1; padding:32px;">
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
                    <button id="save-employee" style="width:100%;background:#007bff;color:#fff;border:none;padding:8px 0;border-radius:4px;">Lưu</button>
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
        </div>
    </div>
    `;
    fetchEmployees();
    document.getElementById("btn-add-employee").addEventListener("click", () => {
        document.getElementById("employee-form").style.display = "block";
        clearForm();
    });
    document.getElementById("save-employee").addEventListener("click", saveEmployee);

    function clearForm() {
        document.getElementById("emp-id").value = "";
        document.getElementById("emp-name").value = "";
        document.getElementById("emp-email").value = "";
        document.getElementById("emp-phone").value = "";
        document.getElementById("emp-join-date").value = "";
        document.getElementById("emp-account").value = "";
        document.getElementById("emp-password").value = "";
        document.getElementById("emp-center").value = "";
        document.getElementById("emp-techstack").selectedIndex = -1;
    }

    function saveEmployee() {
        const id = document.getElementById("emp-id").value;
        const emp = {
            name: document.getElementById("emp-name").value,
            email: document.getElementById("emp-email").value,
            phone_number: document.getElementById("emp-phone").value,
            join_date: document.getElementById("emp-join-date").value,
            account: {
                username: document.getElementById("emp-account").value,
                password: document.getElementById("emp-password").value
            },
            center_id: document.getElementById("emp-center").value,
            tech_stack_ids: Array.from(document.getElementById("emp-techstack").selectedOptions).map(opt => opt.value)
        };
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/employees/${id}` : "/api/employees";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(emp)
        }).then(() => {
            document.getElementById("employee-form").style.display = "none";
            clearForm();
            fetchEmployees();
        });
    }

    function fetchEmployees() {
        fetch("/api/employees")
            .then(res => {
                if (!res.ok) {
                    return res.json().then(errorData => {
                        throw new Error(errorData.message || 'Lỗi khi tải danh sách nhân viên');
                    });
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
                                <td>${emp.name}</td>
                                <td>${emp.email}</td>
                                <td>${emp.phone_number || ''}</td>
                                <td>${joinDate}</td>
                                <td>${emp.center_name || ''}</td>
                                <td>${emp.tech_stacks ? emp.tech_stacks.join(', ') : ''}</td>
                                <td>${emp.account_name || ''}</td>
                                <td>
                                    <button onclick="editEmployee(${emp.id})">Sửa</button>
                                    <button onclick="deleteEmployee(${emp.id})">Xóa</button>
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
                document.getElementById("emp-phone").value = emp.phone_number || '';
                document.getElementById("emp-join-date").value = emp.join_date || '';
                document.getElementById("emp-account").value = emp.account_name || '';
                document.getElementById("emp-password").value = '';
                document.getElementById("emp-center").value = emp.center_id || '';
                
                // Set tech stack selection
                const techStackSelect = document.getElementById("emp-techstack");
                Array.from(techStackSelect.options).forEach(option => {
                    if (emp.tech_stack_ids && emp.tech_stack_ids.includes(parseInt(option.value))) {
                        option.selected = true;
                    } else {
                        option.selected = false;
                    }
                });
                
                document.getElementById("employee-form").style.display = "block";
            });
    };

    window.deleteEmployee = function (id) {
        if (confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
            fetch(`/api/employees/${id}`, { method: "DELETE" })
                .then(() => fetchEmployees());
        }
    };
}
