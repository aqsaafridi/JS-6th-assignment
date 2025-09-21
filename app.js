// 31 to 35 Chapter

//Q1
var now  = new Date();

document.getElementById("dateTime").innerHTML = now;

//Q2

var monthNames = ["january", "February","March","April","May","june","july","august","september","October",
    "November","December"];

    var  now = new Date();

    var monthIndex = now.getMonth();

    alert("Current month is:" + monthNames[monthIndex]);

    //Q3
    var dayNames =["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

    var now = new Date();

    var dayIndex = now.getDay();

    var shortDay = dayNames[dayIndex].slice(0,3);

    alert("Today is:" + shortDay);

    //Q4

    var today = new Date ();

    var day = today.getDay();

    if(day =0 || day == 6){
        alert("It's fun day");
    }else{
        alert("It's a working day");
    }
    
    //Q5

    var today = new Date ();

    var date = today.getDate();

    if(date < 16){
        alert("First FiFteen days pf the month");
    }else{
        alert("Last days of the month");
    }

    //Q7

    var now = new Date ();

    var hours = now.getHours();

    if(hours < 12){
        alert("It's AM")
    }else{
        alert("It's PM");
    }

    //Q8

    var Laterdate = new Date (2020,11,31);

    alert("Leter date:" + Laterdate);

    //Q9

    var RamadanDate = new Date ("June 18,2015");

    var today = new Date ();

    var diff = today.getTime()-RamadanDate.getTime();

    var daysPassed = Math.floor(diff /(1000* 60* 60* 24));

    alert(daysPassed + "days have passed since Ramadan, 2015");

    //Q10
    var referenceDate = new Date();

    var beginning2015 = new Date ("January 1,2015 00:00:00");

    var diff = referenceDate.getTime()- beginning2015.getTime();

    var secondPassed = Math.floor(diff/1000);

    document.write("Seconds elaped between" + beginning2015+ "and" + referenceDate+"is" + "SecondsPassed");
    
