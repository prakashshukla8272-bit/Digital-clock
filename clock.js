  function updateClock() {
    let now = new Date();

    let hour = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();
    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    hour = hour ? hour : 12;

    
    hour = hour < 10 ? "0" + hour : hour;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;

    document.querySelector(".hour").textContent = hour;
    document.querySelector(".min").textContent = min;
    document.querySelector(".sec").textContent = sec;
    document.querySelector(".Am").textContent = ampm;

    
    const days = ["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];
    const day = days[now.getDay()];
    const date = now.getDate();
    const month = now.getMonth() + 1; 
    const year = now.getFullYear();

    document.querySelector(".day").textContent = day;
    document.querySelector(".date").textContent = date < 10 ? "0" + date : date;
    document.querySelector(".month").textContent = month < 10 ? "0" + month : month;
    document.querySelector(".year").textContent = year;
  }

  
  setInterval(updateClock, 1000);
  updateClock(); 
