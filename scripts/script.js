const thisYear = new Date().getFullYear();
const thisMonth = new Date().getMonth() + 1;
const thisDate = new Date().getDate();
const accessDate = document.querySelector('.date-input');
const outputAge = document.querySelector('.age-output');
const ageButton = document.querySelector('.age-button');

function accessAge() {
    const dateValue = accessDate.value;
    
    if(dateValue) {
        const year = Number(dateValue.slice(0, 4));
        const month = Number(dateValue.slice(5, 7));
        const day = Number(dateValue.slice(8, 10));
        
        let yearDifference = thisYear - year;
        let monthDifference = thisMonth - month;
        let dayDifference = thisDate - day;
        
        if(monthDifference < 0 || monthDifference === 0 && dayDifference < 0) {
            yearDifference--;
        }
        if(yearDifference >=  0) {
            outputAge.innerHTML = `Your are ${yearDifference} years old`;
        } else {
            outputAge.innerHTML = `You have not been given birth to yet`;
        }
    }
}

ageButton.addEventListener('click', () => {
    accessAge();
    accessDate.value = '';
});

accessDate.addEventListener('keydown', (event) => {
    if(event.key === 'Enter') {
        accessAge();
        accessDate.value = '';
    }
});

accessDate.addEventListener('click', () => {
    outputAge.innerHTML = '';

});