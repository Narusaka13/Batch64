// projects.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const projectForm = document.getElementById('projectForm');
    const projectsGrid = document.getElementById('projects-grid');
    const imageUpload = document.getElementById('image-upload');
    const fileName = document.getElementById('file-name');
    const uploadArea = document.getElementById('upload-area');
    
    // Sample dummy projects data
    const dummyProjects = [
        {
            id: 1,
            name: "Dumbways Mobile App",
            duration: "Jul 2021 - Dec 2021",
            description: "App that used for dumbways students, it was equipped with features such as schedules, assignment submissions, and progress tracking.",
            technologies: ["React Js", "Node Js", "TypeScript"],
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 2,
            name: "E-Commerce Platform",
            duration: "Mar 2022 - Aug 2022",
            description: "Full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
            technologies: ["Next Js", "Node Js", "TypeScript"],
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 3,
            name: "Task Management System",
            duration: "Jan 2023 - Present",
            description: "Collaborative task management system with real-time updates, team collaboration, and progress tracking features.",
            technologies: ["React Js", "Next Js", "Node Js"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 4,
            name: "Weather Dashboard",
            duration: "Nov 2022 - Dec 2022",
            description: "Real-time weather application with location-based forecasts, weather maps, and historical data visualization.",
            technologies: ["React Js", "TypeScript"],
            image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        }
    ];
    
    // Load projects from localStorage or use dummy data
    let projects = JSON.parse(localStorage.getItem('projects')) || dummyProjects;
    
    // File upload handling
    if (imageUpload) {
        imageUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                fileName.textContent = file.name;
            }
        });
        
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            uploadArea.style.backgroundColor = 'rgba(149, 213, 178, 0.2)';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            uploadArea.style.backgroundColor = '';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            uploadArea.style.backgroundColor = '';
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                imageUpload.files = e.dataTransfer.files;
                fileName.textContent = file.name;
            }
        });
    }
    
    // Render projects
    function renderProjects() {
        projectsGrid.innerHTML = '';
        
        projects.forEach(project => {
            const projectCard = createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // Create project card element
    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.id = project.id;
        
        const techBadges = project.technologies.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
        
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.name}" onerror="this.src='https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80'">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.name}</h3>
                <p class="project-duration">
                    <i class="far fa-calendar-alt"></i> ${project.duration}
                </p>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${techBadges}
                </div>
                <div class="project-actions">
                    <button class="action-btn edit-btn" onclick="editProject(${project.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn delete-btn" onclick="deleteProject(${project.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }
    
    // Form submission
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const projectName = document.getElementById('project-name').value;
            const startDate = document.getElementById('start-date').value;
            const endDate = document.getElementById('end-date').value;
            const description = document.getElementById('description').value;
            
            // Get selected technologies
            const techCheckboxes = document.querySelectorAll('input[name="tech"]:checked');
            const technologies = Array.from(techCheckboxes).map(cb => {
                switch(cb.value) {
                    case 'nodejs': return 'Node Js';
                    case 'nextjs': return 'Next Js';
                    case 'reactjs': return 'React Js';
                    case 'typescript': return 'TypeScript';
                    default: return cb.value;
                }
            });
            
            // Get image
            let imageUrl = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80';
            
            if (imageUpload.files[0]) {
                const file = imageUpload.files[0];
                imageUrl = URL.createObjectURL(file);
            }
            
            // Format dates
            const formatDate = (dateString) => {
                const date = new Date(dateString);
                return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            };
            
            const duration = `${formatDate(startDate)} - ${formatDate(endDate)}`;
            
            // Create new project
            const newProject = {
                id: Date.now(), // Simple ID generation
                name: projectName,
                duration: duration,
                description: description,
                technologies: technologies,
                image: imageUrl
            };
            
            // Add to projects array
            projects.unshift(newProject);
            
            // Save to localStorage
            localStorage.setItem('projects', JSON.stringify(projects));
            
            // Render projects
            renderProjects();
            
            // Reset form
            projectForm.reset();
            fileName.textContent = 'No file chosen';
            
            // Show success message
            alert('Project added successfully!');
        });
    }
    
    // Global functions for button actions
    window.editProject = function(id) {
        const project = projects.find(p => p.id === id);
        if (project) {
            // Populate form with project data
            document.getElementById('project-name').value = project.name;
            document.getElementById('description').value = project.description;
            
            // Set technologies
            document.querySelectorAll('input[name="tech"]').forEach(cb => {
                const techValue = project.technologies.map(t => t.toLowerCase().replace(' ', ''));
                cb.checked = techValue.includes(cb.value);
            });
            
            // Scroll to form
            document.querySelector('.project-form-section').scrollIntoView({ behavior: 'smooth' });
            
            // Show edit mode message
            alert(`Editing: ${project.name}`);
        }
    };
    
    window.deleteProject = function(id) {
        if (confirm('Are you sure you want to delete this project?')) {
            projects = projects.filter(p => p.id !== id);
            localStorage.setItem('projects', JSON.stringify(projects));
            renderProjects();
        }
    };
    
    // Initial render
    renderProjects();
    
    // Set minimum date for end date based on start date
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');
    
    if (startDateInput && endDateInput) {
        startDateInput.addEventListener('change', function() {
            endDateInput.min = this.value;
            if (endDateInput.value && endDateInput.value < this.value) {
                endDateInput.value = this.value;
            }
        });
        
        // Set today as default for both dates
        const today = new Date().toISOString().split('T')[0];
        startDateInput.value = today;
        endDateInput.value = today;
        endDateInput.min = today;
    }
});