let sidebarBtn = document.querySelector (`nav .sidebarBtn`);
let sidebar = document.querySelector (`.sidebar`);
let cancel = document.querySelector (`.sidebar .cancel`);

const openSidebar = () => {
    sidebar.classList.add('active')
}

sidebarBtn.addEventListener('click', openSidebar);

const closeSidebar = (event) => {
    const {target} = event;
    if(target.classList.contains('sidebar') || target.classList.contains('cancel')){
        sidebar.classList.remove('active')
    }
}


cancel.addEventListener('click', closeSidebar);

sidebar.addEventListener('click', closeSidebar);
