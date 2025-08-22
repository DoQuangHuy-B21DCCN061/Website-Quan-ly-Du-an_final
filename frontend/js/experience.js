export function loadExperienceUI() {
    const content = document.getElementById("content");
    content.innerHTML = `
    <div style="display:flex; align-items:flex-start;">
        <div style="flex:1; padding:32px;">
            <div id="experience-manage" style="max-width:800px; margin-bottom:32px;">
                <h2 style="margin-top:0;">Quản lý Kinh nghiệm Nhân viên</h2>
                
                <!-- Form cập nhật kinh nghiệm -->
                <div id="experience-form" style="margin-bottom:24px; border:1px solid #ddd; padding:20px; border-radius:8px; background:#f9f9f9;">
                    <h3 style="margin-top:0;color:#333;">Cập nhật Kinh nghiệm Nhân viên</h3>
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:15px;">
                        <div>
                            <label for="exp-employee" style="display:block;margin-bottom:5px;font-weight:bold;">Chọn Nhân viên</label>
                            <select id="exp-employee" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                                <option value="">Chọn nhân viên</option>
                            </select>
                        </div>
                        <div>
                            <label for="exp-techstack" style="display:block;margin-bottom:5px;font-weight:bold;">Chọn Tech Stack</label>
                            <select id="exp-techstack" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                                <option value="">Chọn tech stack</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:15px;">
                        <div>
                            <label for="exp-months" style="display:block;margin-bottom:5px;font-weight:bold;">Số tháng kinh nghiệm *</label>
                            <input type="number" id="exp-months" min="0" placeholder="Số tháng" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                        </div>
                        <div>
                            <label for="exp-framework" style="display:block;margin-bottom:5px;font-weight:bold;">Framework (tùy chọn)</label>
                            <input type="text" id="exp-framework" placeholder="Framework sử dụng" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                        </div>
                    </div>
                    
                    <div style="margin-bottom:20px;">
                        <div id="exp-level-display" style="padding:10px;background:#e9ecef;border-radius:4px;text-align:center;font-weight:bold;color:#495057;">
                            Chọn số tháng để xem level kinh nghiệm
                        </div>
                    </div>
                    
                    <button id="save-experience" style="background:#28a745;color:#fff;border:none;padding:12px 24px;border-radius:6px;font-size:16px;cursor:pointer;">Cập nhật Kinh nghiệm</button>
                </div>
                
                <!-- Tìm kiếm nhân viên theo trung tâm và kinh nghiệm -->
                <div id="search-section" style="margin-bottom:24px; border:1px solid #ddd; padding:20px; border-radius:8px; background:#f0f8ff;">
                    <h3 style="margin-top:0;color:#333;">Tìm kiếm Nhân viên theo Kinh nghiệm</h3>
                    
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:15px;">
                        <div>
                            <label for="search-center" style="display:block;margin-bottom:5px;font-weight:bold;">Trung tâm</label>
                            <select id="search-center" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                                <option value="">Chọn trung tâm</option>
                            </select>
                        </div>
                        <div>
                            <label for="search-techstack" style="display:block;margin-bottom:5px;font-weight:bold;">Tech Stack</label>
                            <select id="search-techstack" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                                <option value="">Chọn tech stack</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style="margin-bottom:15px;">
                        <label for="search-min-experience" style="display:block;margin-bottom:5px;font-weight:bold;">Kinh nghiệm tối thiểu (tháng)</label>
                        <input type="number" id="search-min-experience" min="0" value="0" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:4px;">
                    </div>
                    
                    <button id="search-employees" style="background:#17a2b8;color:#fff;border:none;padding:10px 20px;border-radius:4px;cursor:pointer;">Tìm kiếm</button>
                </div>
            </div>
            
            <!-- Hiển thị kết quả -->
            <div id="experience-results">
                <h3>Kết quả Tìm kiếm</h3>
                <div id="search-results-container"></div>
            </div>
            
            <!-- Thống kê kinh nghiệm theo trung tâm -->
            <div id="experience-stats" style="margin-top:32px;">
                <h3>Thống kê Kinh nghiệm theo Trung tâm</h3>
                <div id="stats-container"></div>
            </div>
        </div>
    </div>
    `;
    
    loadEmployees();
    loadTechStacks();
    loadCenters();
    
    document.getElementById("exp-months").addEventListener("input", updateExperienceLevel);
    document.getElementById("save-experience").addEventListener("click", saveExperience);
    document.getElementById("search-employees").addEventListener("click", searchEmployees);
    
    loadExperienceStats();

    function loadEmployees() {
        fetch("/api/employees")
            .then(res => res.json())
            .then(data => {
                const select = document.getElementById("exp-employee");
                select.innerHTML = '<option value="">Chọn nhân viên</option>';
                data.forEach(emp => {
                    const option = document.createElement("option");
                    option.value = emp.id;
                    option.textContent = `${emp.name} (${emp.email})`;
                    select.appendChild(option);
                });
            })
            .catch(error => console.error("Error loading employees:", error));
    }

    function loadTechStacks() {
        fetch("/api/experience/techstacks")
            .then(res => res.json())
            .then(data => {
                const select1 = document.getElementById("exp-techstack");
                const select2 = document.getElementById("search-techstack");
                
                [select1, select2].forEach(select => {
                    select.innerHTML = '<option value="">Chọn tech stack</option>';
                    data.forEach(ts => {
                        const option = document.createElement("option");
                        option.value = ts.id;
                        option.textContent = ts.name;
                        select.appendChild(option);
                    });
                });
            })
            .catch(error => console.error("Error loading tech stacks:", error));
    }

    function loadCenters() {
        fetch("/api/centers")
            .then(res => res.json())
            .then(data => {
                const select = document.getElementById("search-center");
                select.innerHTML = '<option value="">Chọn trung tâm</option>';
                data.forEach(center => {
                    const option = document.createElement("option");
                    option.value = center.id;
                    option.textContent = center.name;
                    select.appendChild(option);
                });
            })
            .catch(error => console.error("Error loading centers:", error));
    }

    function updateExperienceLevel() {
        const months = parseInt(document.getElementById("exp-months").value) || 0;
        const levelDisplay = document.getElementById("exp-level-display");
        
        let level, description, bgColor, textColor;
        
        if (months < 6) {
            level = 'Junior';
            description = 'Mới bắt đầu (0-6 tháng)';
            bgColor = '#fff3cd';
            textColor = '#856404';
        } else if (months < 12) {
            level = 'Junior+';
            description = 'Có kinh nghiệm cơ bản (6-12 tháng)';
            bgColor = '#d1ecf1';
            textColor = '#0c5460';
        } else if (months < 24) {
            level = 'Middle';
            description = 'Kinh nghiệm trung bình (1-2 năm)';
            bgColor = '#d4edda';
            textColor = '#155724';
        } else if (months < 48) {
            level = 'Senior';
            description = 'Kinh nghiệm cao (2-4 năm)';
            bgColor = '#cce5ff';
            textColor = '#004085';
        } else if (months < 72) {
            level = 'Expert';
            description = 'Chuyên gia (4-6 năm)';
            bgColor = '#f8d7da';
            textColor = '#721c24';
        } else {
            level = 'Master';
            description = 'Bậc thầy (6+ năm)';
            bgColor = '#e2e3e5';
            textColor = '#383d41';
        }
        
        levelDisplay.innerHTML = `<strong>${level}</strong><br>${description}`;
        levelDisplay.style.backgroundColor = bgColor;
        levelDisplay.style.color = textColor;
    }

    function saveExperience() {
        const employeeId = document.getElementById("exp-employee").value;
        const techStackId = document.getElementById("exp-techstack").value;
        const months = document.getElementById("exp-months").value;
        const framework = document.getElementById("exp-framework").value;

        if (!employeeId || !techStackId || !months) {
            alert("Vui lòng chọn nhân viên, tech stack và nhập số tháng kinh nghiệm!");
            return;
        }

        if (months < 0) {
            alert("Số tháng kinh nghiệm phải là số dương!");
            return;
        }

        fetch(`/api/experience/employee/${employeeId}/techstack/${techStackId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ months: parseInt(months), framework })
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => {
                    throw new Error(err.message || "Failed to update experience");
                });
            }
            return response.json();
        })
        .then(result => {
            alert(`Cập nhật kinh nghiệm thành công! Level: ${result.experienceLevel.level}`);
            // Clear form
            document.getElementById("exp-employee").value = "";
            document.getElementById("exp-techstack").value = "";
            document.getElementById("exp-months").value = "";
            document.getElementById("exp-framework").value = "";
            const expLevelDisplay = document.getElementById("exp-level-display");
        if (expLevelDisplay) {
            expLevelDisplay.innerHTML = "Chọn số tháng để xem level kinh nghiệm";
        }
            document.getElementById("exp-level-display").style.backgroundColor = "#e9ecef";
            document.getElementById("exp-level-display").style.color = "#495057";
        })
        .catch(error => {
            alert(`Lỗi: ${error.message}`);
        });
    }

    function searchEmployees() {
        const centerId = document.getElementById("search-center").value;
        const techStackId = document.getElementById("search-techstack").value;
        const minExperience = document.getElementById("search-min-experience").value;

        if (!centerId || !techStackId) {
            alert("Vui lòng chọn trung tâm và tech stack!");
            return;
        }

        fetch(`/api/experience/center/${centerId}/techstack/${techStackId}?minMonths=${minExperience}`)
            .then(res => res.json())
            .then(data => {
                const container = document.getElementById("search-results-container");
                
                if (data.length > 0) {
                    let html = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;">';
                    data.forEach(emp => {
                        html += `
                            <div style="border:1px solid #ddd;padding:20px;border-radius:8px;background:white;box-shadow:0 2px 4px rgba(0,0,0,0.1);">
                                <h4 style="margin:0 0 15px 0;color:#333;">${emp.name}</h4>
                                <p style="margin:8px 0;color:#666;"><strong>Email:</strong> ${emp.email}</p>
                                <p style="margin:8px 0;color:#666;"><strong>Trung tâm:</strong> ${emp.center_name}</p>
                                <p style="margin:8px 0;color:#666;"><strong>Tech Stack:</strong> ${emp.tech_stack_name}</p>
                                <p style="margin:8px 0;color:#666;"><strong>Framework:</strong> ${emp.framework || 'Không có'}</p>
                                <div style="margin:15px 0;padding:10px;background:#f8f9fa;border-radius:4px;text-align:center;">
                                    <strong style="color:#007bff;">${emp.experienceLevel.level}</strong><br>
                                    <small style="color:#6c757d;">${emp.experienceLevel.description}</small><br>
                                    <span style="color:#28a745;font-weight:bold;">${emp.experience_months} tháng</span>
                                </div>
                            </div>
                        `;
                    });
                    html += '</div>';
                    container.innerHTML = html;
                } else {
                    container.innerHTML = '<p style="color:#666;font-style:italic;text-align:center;padding:20px;">Không tìm thấy nhân viên phù hợp</p>';
                }
            })
            .catch(error => {
                console.error("Error searching employees:", error);
                alert("Lỗi khi tìm kiếm nhân viên!");
            });
    }

    function loadExperienceStats() {
        // Load stats for all centers
        fetch("/api/experience/center/0/stats")
            .then(res => res.json())
            .then(data => {
                const container = document.getElementById("stats-container");
                
                if (data.length > 0) {
                    let html = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:20px;">';
                    data.forEach(stat => {
                        html += `
                            <div style="border:1px solid #ddd;padding:20px;border-radius:8px;background:white;box-shadow:0 2px 4px rgba(0,0,0,0.1);">
                                <h4 style="margin:0 0 15px 0;color:#333;">${stat.tech_stack_name}</h4>
                                <p style="margin:8px 0;color:#666;"><strong>Số nhân viên:</strong> ${stat.employee_count}</p>
                                <p style="margin:8px 0;color:#666;"><strong>Kinh nghiệm trung bình:</strong> ${Math.round(stat.avg_experience_months)} tháng</p>
                                <p style="margin:8px 0;color:#666;"><strong>Level trung bình:</strong> ${stat.avg_experience_level.level}</p>
                                <p style="margin:8px 0;color:#666;"><strong>Kinh nghiệm:</strong> ${stat.min_experience_months} - ${stat.max_experience_months} tháng</p>
                            </div>
                        `;
                    });
                    html += '</div>';
                    container.innerHTML = html;
                } else {
                    container.innerHTML = '<p style="color:#666;font-style:italic;text-align:center;padding:20px;">Chưa có dữ liệu thống kê</p>';
                }
            })
            .catch(error => {
                console.error("Error loading experience stats:", error);
                const statsContainer = document.getElementById("stats-container");
                if (statsContainer) {
                    statsContainer.innerHTML = '<p style="color:red;text-align:center;padding:20px;">Lỗi khi tải thống kê</p>';
                }
            });
    }
}
