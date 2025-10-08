const tabItems = document.querySelectorAll('.tabItem');
const tabContentItems = document.querySelectorAll('.tab-content-item');

function selectItem(e) {
    removeBorder();
    removeShow();
    this.classList.add('tabborder');
    console.log(this.id);
    const tabContentItem = document.getElementById(`${this.id}-content`);
    console.log(tabContentItem)
    tabContentItem.classList.add('show');
};

const removeBorder = () => {
    tabItems.forEach(item => item.classList.remove('tabborder'));
};

const removeShow = () => {
    tabContentItems.forEach(item => item.classList.remove('show'));
};

tabItems.forEach(item => item.addEventListener("click", selectItem));
