const app = document.querySelector(".app");

function updateCalendar() {
    const now = new Date();
    const day = now.getDate();

    const monthNames = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    document.getElementById("day").innerText = day;
    document.getElementById("month").innerText = monthNames[now.getMonth()];
}

updateCalendar();

