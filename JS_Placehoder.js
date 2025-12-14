// ============================================
// PART 1: FORM HANDLING DISPLAY
// ============================================

function handleFormSubmit() {
    console.log("🟢 FORM SUBMIT FUNCTION STARTED!");
    
    // Get values from form
    const name = document.getElementById('project-name').value;
    const start = document.getElementById('start-date').value;
    const end = document.getElementById('end-date').value;
    const desc = document.getElementById('description').value;
    
    // Console for debugging
    console.log("=== FORM DATA ===");
    console.log("Name:", name);
    console.log("Start:", start);
    console.log("End:", end);
    console.log("Desc:", desc);
    console.log("=================");
    
    // Check if name is empty
    if (name === "") {
        alert("⚠️ Please enter a project name!");
        return;
    }
    
    // Display the new project
    addUserProject(name, start, end, desc);
    
    // Show success message
    alert("✅ Project added to the list!");
    
    // Clear form
    document.getElementById('projectForm').reset();
}

// ============================================
// PART 2: ADD INPUT PROJECT
// ============================================

function addUserProject(name, start, end, desc) {
    console.log("➕ Adding user project:", name);
    
    // 1. Find where to put projects
    const projectsGrid = document.getElementById('projects-grid');
    
    // 2. Create date display text
    let dateText = "No dates set";
    if (start || end) {
        dateText = `${start || "?"} to ${end || "?"}`;
    }
    
    // 3. Create description text
    let descriptionText = desc || "No description provided.";
    
    // 4. Create the project HTML 
    const newProjectHTML = `
        <div class="project-card">
            <div class="project-image">
                <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" 
                     alt="${name}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${name}</h3>
                <p class="project-duration">
                    <i class="far fa-calendar-alt"></i> ${dateText}
                </p>
                <p class="project-description">${descriptionText}</p>
                <div class="project-tech">
                    <span class="tech-badge">New</span>
                    <span class="tech-badge">From Form</span>
                </div>
                <div class="project-actions">
                    <button class="action-btn edit-btn" onclick="alert('Edit would work here')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="alert('Delete would work here')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // 5. Add it to the TOP 
    projectsGrid.innerHTML = newProjectHTML + projectsGrid.innerHTML;
    
    console.log("✅ User project added successfully!");
    console.log("ℹ️ Project will disappear on page refresh.");
}

// ============================================
// PART 3: DUMMY PROJECTS FILL
// ============================================

function createProject1() {
    console.log("➕ Creating Project 1...");
    const grid = document.getElementById('projects-grid');
    grid.innerHTML += `
        <div class="project-card">
            <div class="project-image">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" 
                     alt="Dumbways Mobile App">
            </div>
            <div class="project-content">
                <h3 class="project-title">Dumbways Mobile App</h3>
                <p class="project-duration"><i class="far fa-calendar-alt"></i> Jul 2021 - Dec 2021</p>
                <p class="project-description">App that used for dumbways students with schedules and assignments.</p>
                <div class="project-tech">
                    <span class="tech-badge">React Js</span>
                    <span class="tech-badge">Node Js</span>
                </div>
                <div class="project-actions">
                    <button class="action-btn edit-btn" onclick="alert('Edit would work here')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="alert('Delete would work here')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createProject2() {
    console.log("➕ Creating Project 2...");
    const grid = document.getElementById('projects-grid');
    grid.innerHTML += `
        <div class="project-card">
            <div class="project-image">
                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" 
                     alt="E-Commerce Platform">
            </div>
            <div class="project-content">
                <h3 class="project-title">E-Commerce Platform</h3>
                <p class="project-duration"><i class="far fa-calendar-alt"></i> Mar 2022 - Aug 2022</p>
                <p class="project-description">Full-featured e-commerce platform with shopping cart.</p>
                <div class="project-tech">
                    <span class="tech-badge">Next Js</span>
                    <span class="tech-badge">Node Js</span>
                </div>
                <div class="project-actions">
                    <button class="action-btn edit-btn" onclick="alert('Edit would work here')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="alert('Delete would work here')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createProject3() {
    console.log("➕ Creating Project 3...");
    const grid = document.getElementById('projects-grid');
    grid.innerHTML += `
        <div class="project-card">
            <div class="project-image">
                <img src="https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" 
                     alt="Weather Dashboard">
            </div>
            <div class="project-content">
                <h3 class="project-title">Weather Dashboard</h3>
                <p class="project-duration"><i class="far fa-calendar-alt"></i> Nov 2022 - Dec 2022</p>
                <p class="project-description">Real-time weather application with forecasts.</p>
                <div class="project-tech">
                    <span class="tech-badge">React Js</span>
                    <span class="tech-badge">TypeScript</span>
                </div>
                <div class="project-actions">
                    <button class="action-btn edit-btn" onclick="alert('Edit would work here')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="alert('Delete would work here')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// PART 4: DISPLAY DUMMY PROJECTS
// ============================================

function displayDummyProjects() {
    console.log("🎨 Showing dummy projects...");
    
    // Clear grid first
    document.getElementById('projects-grid').innerHTML = '';
    
    // Add dummy projects one by one
    createProject1();
    createProject2();
    createProject3();
    
    console.log("✅ 3 dummy projects added");
}

// ============================================
// PART 5: PAGE LOAD
// ============================================

window.onload = function() {
    console.log("🚀 Page loaded!");
    console.log("📋 Features:");
    console.log("   1. Form captures name, dates, description");
    console.log("   2. Shows 3 dummy projects");
    console.log("   3. User projects appear at TOP");
    console.log("   4. Projects reset on page refresh");
    
    // Show dummy projects
    displayDummyProjects();
    
    console.log("✅ Ready! Fill form and click Submit.");
};