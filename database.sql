-- 1. Project Types
CREATE TABLE project_types (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048),
    priority INT
);

-- 2. Project Status
CREATE TABLE project_status (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048),
    status VARCHAR(256),
    project_typesid INT,
    FOREIGN KEY (project_typesid) REFERENCES project_types(id)
);

-- 3. Clients
CREATE TABLE clients (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    phone_number VARCHAR(10),
    email VARCHAR(256)
);

-- 4. Centers
CREATE TABLE centers (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048)
);

-- 5. Employees
CREATE TABLE employees (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    phone_number VARCHAR(10),
    email VARCHAR(256),
    join_date DATE
);

-- 6. Centers - Employees
CREATE TABLE centers_employees (
    centersid INT,
    employeesid INT,
    PRIMARY KEY (centersid, employeesid),
    FOREIGN KEY (centersid) REFERENCES centers(id),
    FOREIGN KEY (employeesid) REFERENCES employees(id)
);

-- 7. Tech Stacks
CREATE TABLE tech_stacks (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048),
    status VARCHAR(20)
);

-- 8. Tech Stacks - Employees
CREATE TABLE tech_stacks_employees (
    id INT PRIMARY KEY IDENTITY(1,1),
    tech_stacksid INT,
    employeesid INT,
    exp INT,
    framework VARCHAR(25),
    FOREIGN KEY (tech_stacksid) REFERENCES tech_stacks(id),
    FOREIGN KEY (employeesid) REFERENCES employees(id)
);

-- 9. Projects
CREATE TABLE projects (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048),
    clientsid INT,
    project_typesid INT,
    project_statusid INT,
    FOREIGN KEY (clientsid) REFERENCES clients(id),
    FOREIGN KEY (project_typesid) REFERENCES project_types(id),
    FOREIGN KEY (project_statusid) REFERENCES project_status(id)
);

-- 10. Milestones
CREATE TABLE milestones (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(256),
    description VARCHAR(2048),
    start_date DATE,
    end_date DATE,
    projectsid INT,
    FOREIGN KEY (projectsid) REFERENCES projects(id)
);

-- 11. Projects - Members
CREATE TABLE projects_members (
    projectsid INT NOT NULL,
    employeesid INT NOT NULL,
    role VARCHAR(25),
    join_date DATE,
    leave_date DATE,
    status VARCHAR(25),
    PRIMARY KEY (projectsid, employeesid),
    FOREIGN KEY (projectsid) REFERENCES projects(id),
    FOREIGN KEY (employeesid) REFERENCES employees(id)
);

-- 12. Projects - Tech Stacks
CREATE TABLE projects_tech_stacks (
    projectsid INT,
    tech_stacksid INT,
    PRIMARY KEY (projectsid, tech_stacksid),
    FOREIGN KEY (projectsid) REFERENCES projects(id),
    FOREIGN KEY (tech_stacksid) REFERENCES tech_stacks(id)
);

-- 13. Accounts
CREATE TABLE accounts (
    id INT PRIMARY KEY IDENTITY(1,1),
    username VARCHAR(256) UNIQUE NOT NULL,
    password VARCHAR(256) NOT NULL,
    email VARCHAR(256),
    phone_number VARCHAR(10),
    name VARCHAR(256)
);

-- 14. Refresh Tokens
CREATE TABLE refresh_tokens ( 
    id INT PRIMARY KEY IDENTITY(1,1), 
    account_id INT NOT NULL, 
    token NVARCHAR(MAX) NOT NULL, 
    expires_at DATETIME NOT NULL, 
    created_at DATETIME DEFAULT GETDATE(), 
    FOREIGN KEY (account_id) 
    REFERENCES accounts(id) 
);