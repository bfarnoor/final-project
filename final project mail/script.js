const mails = [
    {
        pic: "images/avatar3.png",
        name: "Borge Refsnes",
        date: "Sep 27, 2015",
        subject: "Remember Me",
        mailbody: "Hello, i just wanted to let you know that i'll be home at lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br> Best Regards, <br> Borge Refsnes"
    },
    {
        pic: "images/avatar5.png",
        name: "Jane Doe",
        date: "Sep 25, 2015",
        subject: "None",
        mailbody: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. <br> Forever yours, <br> jane"
    },
    {
        pic: "images/avatar2.png",
        name: "John Doe",
        date: "Sep 23, 2015",
        subject: "None",
        mailbody: "Welcome. <br> thats it!"
    },
];

const mailpic = document.getElementById("pic");
const subject = document.getElementById("subject");
const mailfrom = document.getElementById("from");
const mailbody = document.getElementById("mailbody");
const maildate = document.getElementById("date");

function getMail(i) {
    mailpic.src = mails[i].pic;
    subject.innerHTML = mails[i].subject;
    mailfrom.innerHTML = mails[i].name;
    maildate.innerHTML = mails[i].date;
    mailbody.innerHTML = mails[i].mailbody;

    document.querySelectorAll(".inbox").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".inbox")[i].classList.add("active");
}

document.getElementById("person1").innerHTML = mails[0].name;
document.getElementById("person2").innerHTML = mails[1].name;
document.getElementById("person3").innerHTML = mails[2].name;

document.getElementById("person1Mobile").innerHTML = mails[0].name;
document.getElementById("person2Mobile").innerHTML = mails[1].name;
document.getElementById("person3Mobile").innerHTML = mails[2].name;

getMail(0);