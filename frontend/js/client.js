export function loadClientUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="flex:1; padding:32px;">
        <h2>Quản lý Khách Hàng</h2>
        <button id="btn-add-client" style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Thêm Khách Hàng</button>
        <div id="client-form" style="display:none; margin: 20px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h3 id="form-title">Thông tin Khách Hàng</h3>
            <input type="hidden" id="client-id" value="">
            <div style="margin: 10px 0;">
                <label for="client-name">Tên Khách Hàng *:</label>
                <input type="text" id="client-name" placeholder="Tên Khách Hàng" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
            </div>
            <div style="margin: 10px 0;">
                <label for="client-email">Email *:</label>
                <input type="email" id="client-email" placeholder="Email" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
            </div>
            <div style="margin: 10px 0;">
                <label for="client-phone">Số điện thoại:</label>
                <input type="tel" id="client-phone" placeholder="Số điện thoại" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
            </div>
            <div style="margin: 10px 0;">
                <button id="save-client" style="background: #28a745; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer; margin-right: 10px;">Lưu</button>
                <button id="cancel-client" style="background: #6c757d; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer;">Hủy</button>
            </div>
        </div>
        <div id="client-list">
            <h3>Danh sách Khách Hàng</h3>
            <div id="client-items"></div>
        </div>
    </div>
    `;

    document.getElementById("btn-add-client").addEventListener("click", () => {
        document.getElementById("form-title").textContent = "Thêm Khách Hàng Mới";
        document.getElementById("client-form").style.display = "block";
        document.getElementById("client-id").value = "";
        document.getElementById("client-name").value = "";
        document.getElementById("client-email").value = "";
        document.getElementById("client-phone").value = "";
    });

    document.getElementById("save-client").addEventListener("click", saveClient);
    document.getElementById("cancel-client").addEventListener("click", () => {
        document.getElementById("client-form").style.display = "none";
    });

    fetchClients();

    function saveClient() {
        const id = document.getElementById("client-id").value;
        const name = document.getElementById("client-name").value.trim();
        const email = document.getElementById("client-email").value.trim();
        const phone = document.getElementById("client-phone").value.trim();
        
        if (!name) {
            alert("Vui lòng nhập tên khách hàng!");
            return;
        }
        
        if (!email) {
            alert("Vui lòng nhập email!");
            return;
        }
        
        // Basic email val
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Vui lòng nhập email hợp lệ!");
            return;
        }
        
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/clients/${id}` : "/api/clients";
        
        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone_number: phone })
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.error || "Failed to save client");
                });
            }
            return response.json();
        })
        .then(() => {
            document.getElementById("client-form").style.display = "none";
            fetchClients();
            alert(id ? "Cập nhật khách hàng thành công!" : "Thêm khách hàng thành công!");
        })
        .catch(error => {
            alert(`Lỗi: ${error.message}`);
        });
    }

    function editClient(client) {
        document.getElementById("form-title").textContent = "Chỉnh sửa Khách Hàng";
        document.getElementById("client-id").value = client.id;
        document.getElementById("client-name").value = client.name;
        document.getElementById("client-email").value = client.email;
        document.getElementById("client-phone").value = client.phone_number || "";
        document.getElementById("client-form").style.display = "block";
    }

    function deleteClient(id, name) {
        if (confirm(`Bạn có chắc chắn muốn xóa khách hàng "${name}"?`)) {
            fetch(`/api/clients/${id}`, {
                method: "DELETE"
            })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(err => {
                        throw new Error(err.error || "Failed to delete client");
                    });
                }
                return response.json();
            })
            .then(() => {
                fetchClients();
                alert("Xóa khách hàng thành công!");
            })
            .catch(error => {
                alert(`Lỗi: ${error.message}`);
            });
        }
    }

    function fetchClients() {
        fetch("/api/clients")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch clients");
                }
                return res.json();
            })
            .then(data => {
                const container = document.getElementById("client-items");
                if (!container) return; // guard if not rendered
                container.innerHTML = "";
                
                if (!Array.isArray(data) || data.length === 0) {
                    container.innerHTML = "<p style='color: #666; font-style: italic;'>Chưa có khách hàng nào</p>";
                    return;
                }
                
                data.forEach(client => {
                    const div = document.createElement("div");
                    div.style.cssText = "border: 1px solid #ddd; margin: 10px 0; padding: 15px; border-radius: 5px; background: #f9f9f9;";
                    div.innerHTML = `
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <div style="flex: 1;">
                                <h4 style="margin: 0 0 10px 0; color: #333;">${client.name}</h4>
                                <p style="margin: 5px 0; color: #666;"><strong>Email:</strong> ${client.email}</p>
                                ${client.phone_number ? `<p style="margin: 5px 0; color: #666;"><strong>Số điện thoại:</strong> ${client.phone_number}</p>` : ''}
                                <small style="color: #999;">ID: ${client.id}</small>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button class="edit-client-btn" data-client='${JSON.stringify(client)}' style="background: #ffc107; color: #212529; padding: 5px 10px; border: none; border-radius: 3px; cursor: pointer;">Sửa</button>
                                <button class="delete-client-btn" data-id="${client.id}" data-name="${client.name}" style="background: #dc3545; color: white; padding: 5px 10px; border: none; border-radius: 3px; cursor: pointer;">Xóa</button>
                            </div>
                        </div>
                    `;
                    
                    // Add event listeners
                    const editBtn = div.querySelector('.edit-client-btn');
                    const deleteBtn = div.querySelector('.delete-client-btn');
                    
                    editBtn.addEventListener('click', () => {
                        const clientData = JSON.parse(editBtn.dataset.client);
                        editClient(clientData);
                    });
                    
                    deleteBtn.addEventListener('click', () => {
                        const id = deleteBtn.dataset.id;
                        const name = deleteBtn.dataset.name;
                        deleteClient(id, name);
                    });
                    
                    container.appendChild(div);
                });
            })
            .catch(error => {
                console.error("Error fetching clients:", error);
                const container = document.getElementById("client-items");
                if (container) {
                    container.innerHTML = "<p style='color: red;'>Lỗi khi tải danh sách khách hàng</p>";
                }
            });
    }

}
