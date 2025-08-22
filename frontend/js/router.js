import { loadEmployeeUI } from './employee.js';
import { loadTechStackUI } from './techstack.js';
import { loadCenterUI } from './center.js';
import { loadClientUI } from './client.js';
import { loadProjectUI } from './project.js';

const routes = {
    employee: loadEmployeeUI,
    techstack: loadTechStackUI,
    center: loadCenterUI,
    client: loadClientUI,
    project: loadProjectUI
};

export function navigateTo(route) {
    console.log(`Navigating to route: ${route}`); // Debug log
    if (routes[route]) {
        routes[route]();
    } else {
        console.error(`Route ${route} not found`);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded event fired'); // Debug log
    const sidebarMenu = document.querySelector('.sidebar ul');
    if (sidebarMenu) {
        console.log('Sidebar menu found'); // Debug log
        sidebarMenu.addEventListener('click', (e) => {
            const target = e.target.closest('a');
            if (!target) return;
            e.preventDefault();
            
            const menuId = target.parentElement.id;
            if (menuId) {
                const route = menuId.replace('menu-', '');
                console.log(`Sidebar link clicked: ${route}`); // Debug log
                navigateTo(route);
            }
        });
    } else {
        console.error('Sidebar menu not found'); // Debug log
    }
});
