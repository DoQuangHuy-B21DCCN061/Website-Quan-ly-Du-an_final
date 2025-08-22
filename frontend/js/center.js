export function loadCenterUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="flex:1; padding:32px;">
        <h2>Quản lý Trung Tâm</h2>
        <button id="btn-add-center" style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Thêm Trung Tâm</button>
        <div id="center-form" style="display:none; margin: 20px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h3>Thông tin Trung Tâm</h3>
            <div style="margin: 10px 0;">
                <label for="center-name">Tên Trung Tâm *:</label>
                <input type="text" id="center-name" placeholder="Tên Trung Tâm" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px;">
            </div>
            <div style="margin: 10px 0;">
                <label for="center-description">Mô tả:</label>
                <textarea id="center-description" placeholder="Mô tả trung tâm" style="width: 100%; padding: 8px; margin: 5px 0; border: 1px solid #ddd; border-radius: 3px; height: 80px;"></textarea>
            </div>
            <div style="margin: 10px 0;">
                <button id="save-center" style="background: #28a745; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer; margin-right: 10px;">Lưu</button>
                <button id="cancel-center" style="background: #6c757d; color: white; padding: 8px 16px; border: none; border-radius: 3px; cursor: pointer;">Hủy</button>
            </div>
        </div>
        <div id="center-list">
            <h3>Danh sách Trung Tâm</h3>
            <div id="center-items"></div>
        </div>
    </div>
    `;

    document.getElementById("btn-add-center").addEventListener("click", () => {
        document.getElementById("center-form").style.display = "block";
        document.getElementById("center-name").value = "";
        document.getElementById("center-description").value = "";
    });

    document.getElementById("save-center").addEventListener("click", saveCenter);
    document.getElementById("cancel-center").addEventListener("click", () => {
        document.getElementById("center-form").style.display = "none";
    });

    fetchCenters();

    function saveCenter() {
        const name = document.getElementById("center-name").value.trim();
        const description = document.getElementById("center-description").value.trim();
        
        if (!name) {
            alert("Vui lòng nhập tên trung tâm!");
            return;
        }
        
        fetch("/api/centers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, description })
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(err => {
                        throw new Error(err.error || "Failed to save center");
                    });
                }
                return response.json();
            })
            .then(() => {
                document.getElementById("center-form").style.display = "none";
                fetchCenters();
                alert("Thêm trung tâm thành công!");
            })
            .catch(error => {
                alert(`Lỗi: ${error.message}`);
            });
    }

    function fetchCenters() {
        fetch("/api/centers")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch centers");
                }
                return res.json();
            })
            .then(data => {
                const container = document.getElementById("center-items");
                if (!container) {
                    console.warn("center-items container not found");
                    return;
                }
                
                container.innerHTML = "";
                
                if (data.length === 0) {
                    container.innerHTML = "<p style='color: #666; font-style: italic;'>Chưa có trung tâm nào</p>";
                    return;
                }
                
                data.forEach(center => {
                    const div = document.createElement("div");
                    div.style.cssText = "border: 1px solid #ddd; margin: 10px 0; padding: 15px; border-radius: 5px; background: #f9f9f9;";
                    div.innerHTML = `
                        <h4 style="margin: 0 0 10px 0; color: #333;">${center.name}</h4>
                        ${center.description ? `<p style="margin: 5px 0; color: #666;">${center.description}</p>` : ''}
                        <small style="color: #999;">ID: ${center.id}</small>
                    `;
                    container.appendChild(div);
                });
            })
            .catch(error => {
                console.error("Error fetching centers:", error);
                const container = document.getElementById("center-items");
                if (container) {
                    container.innerHTML = "<p style='color: red;'>Lỗi khi tải danh sách trung tâm</p>";
                }
            });
    }
}
