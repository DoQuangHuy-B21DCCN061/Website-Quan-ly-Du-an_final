export function loadTechStackUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="flex:1; padding:32px;">
        <h2>Quản lý Tech Stack</h2>
        <button id="btn-add-techstack" style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Thêm Tech Stack</button>
        <div id="techstack-form" style="display:none; margin: 20px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h3 id="form-title">Thông tin Tech Stack</h3>
            <input type="hidden" id="techstack-id" value="">
            <div style="margin: 10px 0;">
                <label for="techstack-name">Tên Tech Stack *:</label>
                <input type="text" id="techstack-name" placeholder="Tên Tech Stack" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
            </div>
            <div style="margin: 10px 0;">
                <label for="techstack-description">Mô tả:</label>
                <textarea id="techstack-description" placeholder="Mô tả Tech Stack" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px; height: 80px; resize: vertical;"></textarea>
            </div>
            <div style="margin: 10px 0;">
                <label for="techstack-status">Trạng thái:</label>
                <select id="techstack-status" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
                    <option value="Active">Hoạt động</option>
                    <option value="Inactive">Không hoạt động</option>
                </select>
            </div>
            <div style="margin: 10px 0;">
                <button id="save-techstack" style="background: #28a745; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer; margin-right: 10px;">Lưu</button>
                <button id="cancel-techstack" style="background: #6c757d; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer;">Hủy</button>
            </div>
        </div>
        <div id="techstack-list">
            <h3>Danh sách Tech Stack</h3>
            <div id="techstack-items"></div>
        </div>
    </div>
    `;

    document.getElementById("btn-add-techstack").addEventListener("click", () => {
        document.getElementById("form-title").textContent = "Thêm Tech Stack Mới";
        document.getElementById("techstack-form").style.display = "block";
        document.getElementById("techstack-id").value = "";
        document.getElementById("techstack-name").value = "";
        document.getElementById("techstack-description").value = "";
        document.getElementById("techstack-status").value = "Active";
    });

    document.getElementById("save-techstack").addEventListener("click", saveTechStack);
    document.getElementById("cancel-techstack").addEventListener("click", () => {
        document.getElementById("techstack-form").style.display = "none";
    });

    fetchTechStacks();

    function saveTechStack() {
        const id = document.getElementById("techstack-id").value;
        const name = document.getElementById("techstack-name").value.trim();
        const description = document.getElementById("techstack-description").value.trim();
        const status = document.getElementById("techstack-status").value;
        
        if (!name) {
            alert("Vui lòng nhập tên Tech Stack!");
            return;
        }
        
        const method = id ? "PUT" : "POST";
        const url = id ? `/api/techstacks/${id}` : "/api/techstacks";
        
        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, description, status })
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.message || "Failed to save tech stack");
                });
            }
            return response.json();
        })
        .then(() => {
            document.getElementById("techstack-form").style.display = "none";
            fetchTechStacks();
            alert(id ? "Cập nhật Tech Stack thành công!" : "Thêm Tech Stack thành công!");
        })
        .catch(error => {
            alert(`Lỗi: ${error.message}`);
        });
    }

    function editTechStack(techstack) {
        document.getElementById("form-title").textContent = "Chỉnh sửa Tech Stack";
        document.getElementById("techstack-id").value = techstack.id;
        document.getElementById("techstack-name").value = techstack.name;
        document.getElementById("techstack-description").value = techstack.description || "";
        document.getElementById("techstack-status").value = techstack.status || "Active";
        document.getElementById("techstack-form").style.display = "block";
    }

    function deleteTechStack(id, name) {
        if (confirm(`Bạn có chắc chắn muốn xóa Tech Stack "${name}"?`)) {
            fetch(`/api/techstacks/${id}`, {
                method: "DELETE"
            })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(err => {
                        throw new Error(err.message || "Failed to delete tech stack");
                    });
                }
                return response.json();
            })
            .then(() => {
                fetchTechStacks();
                alert("Xóa Tech Stack thành công!");
            })
            .catch(error => {
                alert(`Lỗi: ${error.message}`);
            });
        }
    }

    function fetchTechStacks() {
        fetch("/api/techstacks")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch tech stacks");
                }
                return res.json();
            })
            .then(data => {
                const container = document.getElementById("techstack-items");
                if (!container) return; // guard if element not rendered yet
                container.innerHTML = "";
                
                if (!Array.isArray(data) || data.length === 0) {
                    container.innerHTML = "<p style='color: #666; font-style: italic;'>Chưa có Tech Stack nào</p>";
                    return;
                }
                
                data.forEach(ts => {
                    const div = document.createElement("div");
                    div.style.cssText = "border: 1px solid #ddd; margin: 10px 0; padding: 15px; border-radius: 5px; background: #f9f9f9;";
                    div.innerHTML = `
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <div style="flex: 1;">
                                <h4 style="margin: 0 0 10px 0; color: #333;">${ts.name}</h4>
                                ${ts.description ? `<p style="margin: 5px 0; color: #666;"><strong>Mô tả:</strong> ${ts.description}</p>` : ''}
                                <p style="margin: 5px 0; color: #666;">
                                    <strong>Trạng thái:</strong> 
                                    <span style="color: ${ts.status === 'Active' ? '#28a745' : '#dc3545'}; font-weight: bold;">
                                        ${ts.status === 'Active' ? 'Hoạt động' : 'Không hoạt động'}
                                    </span>
                                </p>
                                <small style="color: #999;">ID: ${ts.id}</small>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button class="edit-techstack-btn" data-techstack='${JSON.stringify(ts)}' style="background: #ffc107; color: #212529; padding: 5px 10px; border: none; border-radius: 3px; cursor: pointer;">Sửa</button>
                                <button class="delete-techstack-btn" data-id="${ts.id}" data-name="${ts.name}" style="background: #dc3545; color: white; padding: 5px 10px; border: none; border-radius: 3px; cursor: pointer;">Xóa</button>
                            </div>
                        </div>
                    `;
                    
                    // Add event listeners
                    const editBtn = div.querySelector('.edit-techstack-btn');
                    const deleteBtn = div.querySelector('.delete-techstack-btn');
                    
                    editBtn.addEventListener('click', () => {
                        const techstackData = JSON.parse(editBtn.dataset.techstack);
                        editTechStack(techstackData);
                    });
                    
                    deleteBtn.addEventListener('click', () => {
                        const id = deleteBtn.dataset.id;
                        const name = deleteBtn.dataset.name;
                        deleteTechStack(id, name);
                    });
                    
                    container.appendChild(div);
                });
            })
            .catch(error => {
                console.error("Error fetching tech stacks:", error);
                const container = document.getElementById("techstack-items");
                if (container) {
                    container.innerHTML = "<p style='color: red;'>Lỗi khi tải danh sách Tech Stack</p>";
                }
            });
    }

}
