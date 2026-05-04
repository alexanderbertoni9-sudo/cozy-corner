function updateCalender() {
    const now = new Date();
    const day = now.getDate();
    const monthName = ['January','Febuary','March','April','May','June','July','August','September','October','Novemeber','December'];

    const month = monthName[now.getMonth()];

    document.getElementById('day').innerText = day;
    document.getElementById('month').innerText = month;
}

updateCalender();

