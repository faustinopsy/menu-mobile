function navbar() {
        const nav = document.getElementById('navbar');
        nav.innerHTML = `
            <ul class="menu-list">
            <div class="indicator"></div>
            <li class="list-item active">
                <a href="#" class="menu-link">
                    <ion-icon name="home-outline" class="menu-icon"></ion-icon>
                </a>
            </li>
            <li class="list-item">
                <a href="#" class="menu-link">
                    <ion-icon name="person-outline" class="menu-icon"></ion-icon>
                </a>
            </li>
            <li class="list-item">
                <a href="#" class="menu-link">
                    <ion-icon name="chatbubble-ellipses-outline" class="menu-icon"></ion-icon>
                </a>
            </li>
            <li class="list-item">
                <a href="#" class="menu-link">
                    <ion-icon name="camera-outline" class="menu-icon"></ion-icon>
                </a>
            </li>
            <li class="list-item">
                <a href="#" class="menu-link">
                    <ion-icon name="settings-outline" class="menu-icon"></ion-icon>
                </a>
            </li>
        </ul>
        `;
       comportamento();
}
function comportamento() {
   const listItems = document.querySelectorAll('.list-item');
        const menuList = document.querySelector('.menu-list');
        function handleItemClick(clickedItem, index) {
            listItems.forEach(item => {
                item.classList.remove('active');
            });

            clickedItem.classList.add('active');
            menuList.style.setProperty('--_active-index', index);
        }
        listItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                handleItemClick(item, index);
            });
        });
        const initialActiveItem = document.querySelector('.list-item.active');
        if (initialActiveItem) {
            const initialIndex = Array.from(listItems).indexOf(initialActiveItem);
            menuList.style.setProperty('--_active-index', initialIndex);
        }
}
 navbar();