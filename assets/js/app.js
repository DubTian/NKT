import {
    logOut,
    checkTeacherDb,
    authChange,
    loadClassType,
    loadNormalClass,
    loadDateClass,
    saveClass,
    deleteClass,
    loadDateHomework,
    saveHomework,
    deleteHomework
} from "./database.js";

const signUpNav = document.getElementById("signUpNav");
const logInNav = document.getElementById("logInNav");
const logOutNav = document.getElementById("logOutNav");
const userNav = document.getElementById("userNav");
const statusNav = document.getElementById("statusNav");

const year = document.getElementById("yearValue");
const month = document.getElementById("monthValue");
const yearBack = document.getElementById("yearBack");
const yearGo = document.getElementById("yearGo");
const monthBack = document.getElementById("monthBack");
const monthGo = document.getElementById("monthGo");

const cell = document.getElementById("cell");
const dateCellHeader = document.getElementById("dateCellHeader");
const classDay = document.getElementById("classDay");

const homeworkButton = document.getElementById("homeworkButton");
const homeworkOverlay = document.getElementById("homeworkOverlay");
const homework = document.getElementById("homework");
const homeworkDate = document.getElementById("homeworkDate");
const homeworkTable = document.getElementById("homeworkTable");
const homeworkFix = document.getElementById("homeworkFix");

const classTypeForm = document.getElementById("classTypeForm");
const swapButton = document.getElementById("swapButton");
const fixButton = document.getElementById("fixButton");
const submitFix = document.getElementById("submitFix");
const dayTypeForm = document.getElementById("dayTypeForm");
const resetButton = document.getElementById("resetButton");

const homeworkDelNoti = document.getElementById("homeworkDelNoti");
const delNotiTitle = document.getElementById("delNotiTitle");
const delNotiFix = document.getElementById("delNotiFix");
const delNotiDel = document.getElementById("delNotiDel");
const homeworkAdd = document.getElementById("homeworkAdd");
const closeDelNoti = document.getElementById("closeDelNoti");
const delOverlay = document.getElementById("delOverlay");

const homeworkFixNoti = document.getElementById("homeworkFixNoti");
const fixNotiTitle = document.getElementById("fixNotiTitle");
const formSubject = document.getElementById("formSubject");
const formDesc = document.getElementById("formDesc");
const fixNotiSubmit = document.getElementById("fixNotiSubmit");
const closeFixNoti = document.getElementById("closeFixNoti");

const cellClasses = document.querySelectorAll(".cell-class");
const dates = document.querySelectorAll(".date");
const mon = document.querySelectorAll(".mon");
const tue = document.querySelectorAll(".tue");
const wed = document.querySelectorAll(".wed");
const thu = document.querySelectorAll(".thu");
const fri = document.querySelectorAll(".fri");
const formClassTypes = document.querySelectorAll(".class-type");

const header = document.querySelector("header");
const main = document.querySelector("main");

const cellTimes = Array.from({length:11}, (_, i) => document.getElementById(`cellTime${i+1}`));

const classes = Array.from({length:11}, (_, i) => {
    return{
        subject: document.getElementById(`class${i+1}-1`),
        teacher: document.getElementById(`class${i+1}-2`),
        room: document.getElementById(`class${i+1}-3`)
    };
});

const headerHeight = () => {
    const height = header.offsetHeight;
    document.documentElement.style.setProperty("--header_height", `${height}px`);
};

const checkUser = async (session) => {
    if(session === null) {
        signUpNav.style.display = "block";
        logInNav.style.display = "block";
        logOutNav.style.display = "none";
        verifyNav.style.display = "none";
        userNav.style.display = "none";
        statusNav.style.display = "none";
    } else {
        signUpNav.style.display = "none";
        logInNav.style.display = "none";
        logOutNav.style.display = "block";
        userNav.style.display = "block";
        userNav.textContent = session.user.user_metadata.username;  
        statusNav.style.display = "block";
        if(await checkTeacherDb()) {
            verifyNav.style.display = "none";
            homeworkAdd.style.display = "flex";
            statusNav.src = "./assets/pictures/check.webp";
            statusNav.title = "ยืนยันสถานะครูแล้ว";
            if(!fixMode) {
                fixButton.style.display = "flex";
            };
        } else {
            verifyNav.style.display = "block";
            statusNav.src = "./assets/pictures/cross.webp";
            statusNav.title = "ยังไม่ได้ยืนยันสถานะครู";
        };
    };
};

const calendarCal = (monthCount, yearCount) => {
    const first = `${yearCount-543}-${monthCount+1}-${1}`;
    const last = `${yearCount-543}-${monthCount+1}-${lastDate(monthCount, yearCount-543)}`;
    const firstDay = new Date(first).getDay();
    const lastDay = new Date(last).getDay();
    const nowDate = new Date().getDate();
    const nowMonth = new Date().getMonth();
    const nowYear = new Date().getFullYear();
    const weekends = [0, 6, 7, 13, 14, 20, 21, 27, 28, 34, 35, 41];

    dates[firstDay].textContent = 1;
    dates[firstDay].classList.remove("block-day", "out-month");

    for(let i = 2; i<=lastDate(monthCount, yearCount-543); i++) {
        dates[firstDay+i-1].textContent = i;
        dates[firstDay+i-1].classList.remove("block-day", "out-month");
    };

    for(let i = 0; firstDay-i-1>=0; i++) {
        dates[firstDay-i-1].textContent = lastDate((monthCount-1+monthNames.length) % monthNames.length, yearCount-543)-i;
        dates[firstDay-i-1].classList.add("out-month");
    };

    if(lastDate(monthCount, yearCount-543)===28 && firstDay===0) {
        for(let i = 1; i<=7; i++) {
            dates[i+27].textContent = i;
            dates[i+27].classList.add("out-month");
        };
        for(let i = 1; i<=7; i++) {
            dates[i+34].textContent = i+13-lastDay;
            dates[i+34].classList.add("out-month");
        };
    } else if(firstDay===6 && lastDate(monthCount, yearCount-543)===29) {
        for(let i = 1; i<=7; i++) {
            dates[i+34].textContent = i;
            dates[i+34].classList.add("out-month");
        };
    } else if((lastDate(monthCount, yearCount-543)>=30 && firstDay>=5)) {
        for(let i = 1; lastDay+i<=6; i++) {
            dates[lastDay+i+35].textContent = i;
            dates[lastDay+i+35].classList.add("out-month");
        };
    } else if(lastDay===6){
        for(let i = 1; i<=7; i++) {
            dates[i+34].textContent = i;
            dates[i+34].classList.add("out-month");
        };
    } else {
        for(let i = 1; lastDay+i<=6; i++) {
            dates[lastDay+i+28].textContent = i;
            dates[lastDay+i+28].classList.add("out-month");
        };
        for(let i = 1; i<=7; i++) {
            dates[i+34].textContent = i+6-lastDay;
            dates[i+34].classList.add("out-month");
        };
    };

    weekends.forEach(weekend => dates[weekend].classList.add("block-day"));

    for(const target of dates) {
        target.style.removeProperty("color");
        target.style.removeProperty("font-weight");
        if(target.textContent==nowDate && !target.classList.contains("out-month") && monthCount===nowMonth && yearCount-543===nowYear) {
            target.style.color = "var(--important_color)";
            target.style.fontWeight = "400";
        };
    };
};

const lastDate = (mv, yv) => {
    let kom = [0, 2, 4, 6, 7, 9, 11];
    let yon = [3, 5, 8, 10];

    if(kom.includes(mv)){
        return(31);
    } else if(yon.includes(mv)) {
        return(30);
    } else {
        if((yv%4 === 0 && yv%100 !== 0) || year%400 === 0){
            return(29);
        } else {
            return(28);
        };
    };
};

const beforeClassLoad = async (target) => {
    if(!target.classList.contains("out-month") && !target.classList.contains("block-day")) {   
        cell.style.display = "block";
        dateCount = target.textContent;
        currDate = `${yearCount-543}-${monthCount+1}-${dateCount}`;
        loadedClass = await loadDateClass(currDate);
        
        if(!!loadedClass) {
            dayTypeForm.value = loadedClass.day_type;
            formClassTypes[loadedClass.class_type-1].checked = true;
        } else {
            dayTypeForm.value = "ปกติ";
            formClassTypes[0].checked = true;
        };

        formClassTypes.forEach((formClassType) => formClassType.dispatchEvent(new Event("change")));
    };
};

const classLoad = day => {
    classDay.textContent = dayMap[day].nameThL;
    
    if(window.matchMedia("(min-width: 768px)").matches) {
        dateCellHeader.innerHTML = `&nbsp;${dayMap[day].nameThS}&nbsp;${dateCount}&nbsp;${monthNames[monthCount]}&nbsp;${yearCount}`;
    } else {
        dateCellHeader.innerHTML = `&nbsp;${dayMap[day].nameThS}&nbsp;${dateCount}/${monthCount+1}/${yearCount}`;
    };

    for(const item of classes) {
        item.subject.innerHTML = "&nbsp;";
        item.teacher.innerHTML = "กำลังโหลด...";
        item.room.innerHTML = "&nbsp;";
    };

    if(result[day-1]) {
        for(const [i, item] of classes.entries()) {
            item.subject.innerHTML = result[day-1].class[i].subject;
            item.teacher.innerHTML = result[day-1].class[i].teacher;
            item.room.innerHTML = result[day-1].class[i].room;
        };
        if(!!loadedClass?.class) {
            for(const [i, item] of classes.entries()) {
                if(loadedClass.class[i] !== null) {
                    item.subject.innerHTML = loadedClass.class[i].subject;
                    item.teacher.innerHTML = loadedClass.class[i].teacher;
                    item.room.innerHTML = loadedClass.class[i].room;
                };
            };
        };
        if((fixClass[0].date===fixClass[1].date) && swapMode) {
            for(const [i, item] of classes.entries()) {
                if(subjectChange[0].class[i] !== null) {
                    item.subject.innerHTML = subjectChange[0].class[i].subject;
                    item.teacher.innerHTML = subjectChange[0].class[i].teacher;
                    item.room.innerHTML = subjectChange[0].class[i].room;
                };
            };
        } else if(swapMode) {
            for(const [i, item] of classes.entries()) {
                if(subjectChange[1].class[i] !== null) {
                    item.subject.innerHTML = subjectChange[1].class[i].subject;
                    item.teacher.innerHTML = subjectChange[1].class[i].teacher;
                    item.room.innerHTML = subjectChange[1].class[i].room;
                };
            };
        };
        if(dayTypeForm.value !== "ปกติ") {
            for(const item of classes) {
                item.subject.innerHTML = "&nbsp;";
                item.teacher.innerHTML = dayTypeForm.value;
                item.room.innerHTML = "&nbsp;";
            };
        };
    } else {
        for(const item of classes) {
            item.subject.innerHTML = "&nbsp;";
            item.teacher.innerHTML = "ไม่มีข้อมูล";
            item.room.innerHTML = "&nbsp;";
        };
    };
};

const homeworkLoad = async () => {
    homeworkTable.innerHTML = `<div class="homework-title homework-head">วิชา</div><div class="homework-title homework-head">งาน</div>`;
    if((preHomework[0]!==undefined) && !isDelHomework) {
        document.documentElement.style.setProperty("--homework_row", `${preHomework.length}`);

        for(const [i, item] of preHomework.entries()) {
            const titleDiv = document.createElement("div");
            const subDiv = document.createElement("div");
            titleDiv.textContent = item.subject;
            subDiv.textContent = item.desc;
            titleDiv.className = "homework-title";
            subDiv.className = "homework-sub";

            if(await checkTeacherDb()) {
                titleDiv.style.cursor= "pointer";
                titleDiv.addEventListener("click", async () => {
                    delOverlay.style.display = "block";
                    homeworkDelNoti.style.animation = "none";
                    homeworkDelNoti.offsetHeight;
                    homeworkDelNoti.style.animation = "push-noti 0.2s ease-out forwards";
                    delNotiTitle.textContent = item.subject;
                    iFixHomework = i;
                });
            };

            homeworkTable.appendChild(titleDiv);
            homeworkTable.appendChild(subDiv);
        };
    } else if((!!loadedHomework) && !isDelHomework) {
        document.documentElement.style.setProperty("--homework_row", `${loadedHomework.homework.length}`);

        for(const [i, item] of loadedHomework.homework.entries()) {
            const titleDiv = document.createElement("div");
            const subDiv = document.createElement("div");
            titleDiv.textContent = item.subject;
            subDiv.textContent = item.desc;
            titleDiv.className = "homework-title";
            subDiv.className = "homework-sub";

            if(await checkTeacherDb()) {
                titleDiv.style.cursor= "pointer";
                titleDiv.addEventListener("click", async () => {
                    delOverlay.style.display = "block";
                    homeworkDelNoti.style.animation = "none";
                    homeworkDelNoti.offsetHeight;
                    homeworkDelNoti.style.animation = "push-noti 0.2s ease-out forwards";
                    delNotiTitle.textContent = item.subject;
                    iFixHomework = i;
                });
            };

            preHomework.push({
                subject: item.subject,
                desc: item.desc
            });

            homeworkTable.appendChild(titleDiv);
            homeworkTable.appendChild(subDiv);
        };
    } else {
        homeworkTable.innerHTML = "";
    }
};

const termCheck = (mv, yv) => {
    if(mv>=4 && mv<=8) {
        return(`${yv}-1`);
    } else if(mv>=9) {
        return(`${yv}-2`);
    } else {
        return(`${yv-1}-2`);
    };
};

const termChange = async (mv, yv) => {
    const preTerm = termCheck(mv, yv);
    if(term !== preTerm) {
        term = preTerm;
        result = await loadNormalClass(term);
    };
};

const clickFixCellClasses = target => {
    const truth = target.style.backgroundColor === "var(--soft_important)";

    if(dayTypeForm.value === "ปกติ") {
        for(const item of cellClasses) {
            item.style.backgroundColor = "var(--soft_soft_important)";
            item.style.boxShadow = "none";
        };

        if(truth) {
            swapButton.style.display = "none";
            submitFix.inert = false;
            submitFix.style.backgroundColor = "var(--submit_color)";
        } else {
            target.style.backgroundColor = "var(--soft_important)";
            target.style.boxShadow = "0 0 1.5rem 0.5rem var(--soft_important)";
            swapButton.style.display = "flex";
            submitFix.inert = true;
            submitFix.style.backgroundColor = "var(--heavy_submit)";
        };
    };
};

const clickChooseCellClasses = target => {
    const truth = target.style.backgroundColor === "var(--soft_important)";

    for(const item of cellClasses) {
        item.style.backgroundColor = "var(--soft_soft_important)";
        item.style.boxShadow = "none";
    };

    if(truth) {
        swapButton.style.display = "none";
    } else {
        swapButton.style.display = "flex";
        target.style.backgroundColor = "var(--soft_important)";
        target.style.boxShadow = "0 0 1.5rem 0.5rem var(--soft_important)";
    };
};

const swapA = () => {
    for(const date of dates) {
        date.inert = true;
    };

    for(const [i, item] of cellClasses.entries()) {
        if(item.style.backgroundColor === "var(--soft_important)") {
            fixClass[0].date = currDate;
            fixClass[0].class = i+1;
            fixClass[0].subject = classes[i].subject.innerHTML;
            fixClass[0].teacher = classes[i].teacher.innerHTML;
            fixClass[0].room = classes[i].room.innerHTML;

            swapMode = true;
            swapButton.textContent = "ตกลง";
            swapButton.style.display = "none";
            dayTypeForm.style.display = "none";
            resetButton.style.display = "block";

            for(const [j, target] of cellClasses.entries()) {
                target.removeEventListener("click", clickCellClasses[j]);
                clickCellClasses[j] = () => clickChooseCellClasses(target);
                target.addEventListener("click", clickCellClasses[j]);
            };
        } else {
            for(const date of dates) {
                date.inert = false;
            };
        };

        item.style.backgroundColor = "var(--soft_soft_important)";
        item.style.boxShadow = "none";
    };
};

const swapB = async () => {
    for(const [i, item] of cellClasses.entries()) {
        if(item.style.backgroundColor === "var(--soft_important)") {
            const part1 = fixClass[0].date.split("-").map(Number);
            const part2 = currDate.split("-").map(Number);
            const normal = await loadNormalClass(term);
            if((termCheck(part1[1]-1, part1[0]+543)!==termCheck(part2[1]-1, part2[0]+543)) || (normal[0]===undefined)) return;

            fixClass[1].date = currDate;
            fixClass[1].class = i+1;
            fixClass[1].subject = classes[i].subject.innerHTML;
            fixClass[1].teacher = classes[i].teacher.innerHTML;
            fixClass[1].room = classes[i].room.innerHTML;

            for(const [j, target] of cellClasses.entries()) {
                target.removeEventListener("click", clickCellClasses[j]);
                clickCellClasses[j] = () => clickFixCellClasses(target);
                target.addEventListener("click", clickCellClasses[j]);
            };
            
            for(const [j, _] of cellClasses.entries()) {
                if(fixClass[0].date === fixClass[1].date) {
                    if(fixClass[0].class === j+1) {
                        subjectChange[0].date = fixClass[0].date;
                        subjectChange[0].class[j] = {
                            "class": fixClass[0].class,
                            "subject": fixClass[1].subject,
                            "teacher": fixClass[1].teacher,
                            "room": fixClass[1].room
                        };
                    };
                    if(fixClass[1].class === j+1) {
                        subjectChange[0].date = fixClass[1].date;
                        subjectChange[0].class[j] = {
                            "class": fixClass[1].class,
                            "subject": fixClass[0].subject,
                            "teacher": fixClass[0].teacher,
                            "room": fixClass[0].room
                        };
                    };
                } else {
                    if(fixClass[0].class === j+1) {
                        subjectChange[0].date = fixClass[0].date;
                        subjectChange[0].class[j] = {
                            "class": fixClass[0].class,
                            "subject": fixClass[1].subject,
                            "teacher": fixClass[1].teacher,
                            "room": fixClass[1].room
                        };
                    };
                    if(fixClass[1].class === j+1) {
                        subjectChange[1].date = fixClass[1].date;
                        subjectChange[1].class[j] = {
                            "class": fixClass[1].class,
                            "subject": fixClass[0].subject,
                            "teacher": fixClass[0].teacher,
                            "room": fixClass[0].room
                        };
                    };
                };
            };

            classLoad(new Date(currDate).getDay());
            
            swapMode = false;
            swapButton.innerHTML = `<img src="./assets/pictures/swap.webp" alt="">สลับกับ`;
            swapButton.style.display = "none";
            dayTypeForm.style.display = "flex";
            submitFix.inert = false;
            submitFix.style.backgroundColor = "var(--submit_color)";
            for(const date of dates) {
                date.inert = true;
            };
        };

        item.style.backgroundColor = "var(--soft_soft_important)";
        item.style.boxShadow = "none";
    };
};

window.addEventListener("reload", headerHeight);
window.addEventListener("resize", headerHeight);

logOutNav.addEventListener("click", async (e) => {
    e.preventDefault();
    await logOut();
});

yearBack.addEventListener("click", async () => {
    if(yearCount===2490) {
        yearCount = new Date().getFullYear()+544;
    } else {
        yearCount--;
    };
    year.textContent = yearCount;
    await termChange(monthCount, yearCount);
    calendarCal(monthCount, yearCount);
});
yearGo.addEventListener("click", async () => {
    if(yearCount===new Date().getFullYear()+544) {
        yearCount = 2490;
    } else {
        yearCount++;
    };
    year.textContent = yearCount;
    await termChange(monthCount, yearCount);
    calendarCal(monthCount, yearCount);
});

monthBack.addEventListener("click", async () => {
    if(monthCount === 0){
        monthCount = 11;
        if(yearCount === 2490) {
            yearCount = new Date().getFullYear()+544;
        } else {
            yearCount--;
        };
        year.textContent = yearCount;
    } else {
        monthCount--
    };
    month.textContent = monthNames[monthCount];
    await termChange(monthCount, yearCount);
    calendarCal(monthCount, yearCount);
});
monthGo.addEventListener("click", async () => {
    if(monthCount === 11){
        monthCount = 0;
        if(yearCount === new Date().getFullYear()+544) {
            yearCount = 2490;
        } else {
            yearCount++;
        };
        year.textContent = yearCount;
    } else {
        monthCount++
    };
    month.textContent = monthNames[monthCount];
    await termChange(monthCount, yearCount);
    calendarCal(monthCount, yearCount);
});

homeworkButton.addEventListener("click", async () => {
    homeworkFix.style.display = "none"
    loadedHomework = await loadDateHomework(currDate);
    preHomework = [];
    homeworkLoad();

    homeworkOverlay.style.display = "block";
    homework.style.animation = "none";
    void homework.offsetWidth;
    homework.style.animation = "slide-R-to-L 0.2s ease-out forwards";
    homeworkDate.innerHTML = `${dateCount}/${monthCount+1}/${yearCount}`;
});

homeworkOverlay.addEventListener("click", () => {
    homework.style.animation = "none";
    void homework.offsetWidth;
    homework.style.animation = "slide-R-to-L 0.15s ease-out reverse forwards";
    homeworkOverlay.style.display = "none";
});

homeworkCancel.addEventListener("click", () => {
    isDelHomework = false;
    homeworkOverlay.click();
    homeworkOverlay.inert = false;
});

homeworkSave.addEventListener("click", async () => {
    if(preHomework[0] === undefined) {
        await deleteHomework(currDate);
    } else {
        await saveHomework(currDate, preHomework);
    };
    
    homeworkOverlay.click();
    homeworkOverlay.inert = false;
    isDelHomework = false;
});

homeworkAdd.addEventListener("click", () => {
    delOverlay.style.display = "block";
    fixNotiTitle.textContent = `เพิ่ม`;
    formSubject.value = "";
    formDesc.value = "";

    homeworkFixNoti.style.animation = "none";
    homeworkFixNoti.offsetHeight;
    homeworkFixNoti.style.animation = "push-noti 0.2s ease-out forwards";
    isAddHomework = true;
});

closeDelNoti.addEventListener("click", () => {
    delOverlay.style.display = "none";
    homeworkDelNoti.style.animation = "none";
    homeworkDelNoti.offsetHeight;
    homeworkDelNoti.style.animation = "push-noti 0.2s ease-out reverse forwards";
});

delNotiDel.addEventListener("click", () => {
    homeworkOverlay.inert = true;
    homeworkFix.style.display = "flex";
    preHomework.splice(iFixHomework, 1);
    if(preHomework[0] === undefined) isDelHomework = true;
    homeworkLoad();
    closeDelNoti.click();
});

delNotiFix.addEventListener("click", () => {
    homeworkDelNoti.style.display = "none";
    homeworkDelNoti.style.transform = "translateX(-50%) translateY(-50%) scale(0)";

    fixNotiTitle.textContent = `แก้ไข ${delNotiTitle.textContent}`;
    formSubject.value = preHomework[iFixHomework].subject;
    formDesc.value = preHomework[iFixHomework].desc;

    homeworkFixNoti.style.animation = "none";
    homeworkFixNoti.offsetHeight;
    homeworkFixNoti.style.animation = "push-noti 0.2s ease-out forwards";
});

fixNotiSubmit.addEventListener("click", () => {
    if(formSubject.value === "") {
        formSubject.style.animation = "none";
        void formSubject.offsetWidth;
        formSubject.style.animation = "shake 0.3s ease-in-out";
        return;
    };
    if(formDesc.value === "") {
        formDesc.style.animation = "none";
        void formDesc.offsetWidth;
        formDesc.style.animation = "shake 0.3s ease-in-out";
        return;
    };

    homeworkOverlay.inert = true;
    homeworkFix.style.display = "flex";
    if(isAddHomework) {
        preHomework.push({
            subject: formSubject.value,
            desc: formDesc.value
        });
        isAddHomework = false;
        isDelHomework = false;
    } else {
        preHomework[iFixHomework] = {
            subject: formSubject.value,
            desc: formDesc.value
        };
    };
    closeFixNoti.click();
    homeworkLoad();
});

closeFixNoti.addEventListener("click", () => {
    delOverlay.style.display = "none";
    homeworkDelNoti.style.display = "flex";
    homeworkDelNoti.style.animation = "none";
    homeworkDelNoti.offsetHeight;

    homeworkFixNoti.style.animation = "none";
    homeworkFixNoti.offsetHeight;
    homeworkFixNoti.style.animation = "push-noti 0.2s ease-out reverse forwards";
});

swapButton.addEventListener("click", e => {
    e.preventDefault();

    if(swapMode) {
        swapB();
    } else {
        swapA();
    };
});

fixButton.addEventListener("click", async () => {
    if(await checkTeacherDb()) {
        for(const date of dates) {
            date.inert = true;
        };

        fixMode = true;
        homeworkButton.style.display = "none";
        fixButton.style.display = "none";
        submitFix.style.display = "flex";
        dayTypeForm.style.display = "flex";
        classTypeForm.style.display = "flex";

        if(dayTypeForm.value === "ปกติ") {
            for(const [i, cellClass] of cellClasses.entries()) {
                clickCellClasses[i] = () => clickFixCellClasses(cellClass);
                cellClass.style.cursor = "pointer";
                cellClass.style.backgroundColor = "var(--soft_soft_important)";
                cellClass.addEventListener("click", clickCellClasses[i]);
            };
        };
    };
});

submitFix.addEventListener("click", async () => {
    if(await checkTeacherDb()) {
        main.style.animation = "2s loading linear infinite";

        const selectedType = Array.from(classTypeForm).find(item => item.checked);
        const fix = subjectChange;
        const notSubject = fix[0].class.every(item => item===null);
        const sameDay = fixClass[0].date === fixClass[1].date;
        const nowDay = new Date(currDate).getDay();
        const nowDayMap = dayMap[nowDay];
        const duplicateClass = Array.from({length:2}, () => true)

        fixMode = false;
        homeworkButton.style.display = "flex";
        fixButton.style.display = "flex";
        resetButton.style.display = "none";
        submitFix.style.display = "none";
        dayTypeForm.style.display = "none";
        swapButton.style.display = "none";
        classTypeForm.style.display = "none";

        for(const [i, cellClass] of cellClasses.entries()) {
            cellClass.style.removeProperty("cursor");
            cellClass.style.removeProperty("background-color");
            cellClass.style.removeProperty("box-shadow");
            cellClass.removeEventListener("click", clickCellClasses[i]);
        };

        if(!notSubject && result[0]!==undefined) {
            let og = result[(new Date(fix[0].date).getDay())-1].class;
            let now = await loadDateClass(fix[0].date);
            for(const [i, item] of fix[0].class.entries()) {
                const final = item ?? now?.class?.[i] ?? null;
                if(final === null) continue;
                
                if((final.subject!=og[i].subject) || (final.teacher!=og[i].teacher) || (final.room!=og[i].room)) {
                    duplicateClass[0] = false;
                    break;
                };
            };

            for(const [i, item] of fix[0].class.entries()) {
                const final = item ?? now?.class?.[i] ?? null;
                if(final === null) continue;
                
                if((final.subject==og[i].subject) && (final.teacher==og[i].teacher) && (final.room==og[i].room)) {
                    fix[0].class[i] = null;
                } else {
                    fix[0].class[i] = final;
                };
            };

            if(!sameDay) {
                og = result[(new Date(fix[1].date).getDay())-1].class;
                now = await loadDateClass(fix[1].date);
                for(const [i, item] of fix[1].class.entries()) {
                    const final = item ?? now?.class?.[i] ?? null;
                    if(final === null) {
                        continue;
                    };
                    
                    if((final.subject!=og[i].subject) || (final.teacher!=og[i].teacher) || (final.room!=og[i].room)) {
                        duplicateClass[1] = false;
                        break;
                    };
                };

                for(const [i, item] of fix[1].class.entries()) {
                    const final = item ?? now?.class?.[i] ?? null;
                    if(final === null) continue;
                
                    if((final.subject==og[i].subject) && (final.teacher==og[i].teacher) && (final.room==og[i].room)) {
                        fix[1].class[i] = null;
                    }   else {
                        fix[1].class[i] = final;
                    };
                };
            };
        };

        if(dayTypeForm.value!=="ปกติ" && result[0]!==undefined) {
            await saveClass(currDate, selectedType.value, null, dayTypeForm.value);
        } else if(result[0]!==undefined) {
            if(notSubject) {
                if(selectedType.value!=1 && selectedType.value!=loadedClass?.class_type) {
                    await saveClass(currDate, selectedType.value, null, dayTypeForm.value);
                } else if(selectedType.value==1 && loadedClass?.class && loadedClass.class_type!=1) {
                    await saveClass(currDate, selectedType.value, null, dayTypeForm.value);
                } else if(dayTypeForm.value!==loadedClass?.day_type && loadedClass?.class) {
                    await saveClass(currDate, selectedType.value, null, dayTypeForm.value);
                } else if(selectedType.value==1 && !(await loadDateClass(currDate))?.class && dayTypeForm.value==="ปกติ") {
                    await deleteClass(currDate);
                };
            } else {
                if(sameDay) {
                    if(!duplicateClass[0]) {
                        await saveClass(fix[0].date, selectedType.value, fix[0].class, dayTypeForm.value)
                    } else if(selectedType.value==1 && duplicateClass[0] && dayTypeForm.value==="ปกติ") {
                        await deleteClass(currDate);
                    };
                } else {
                    for(const [i, item] of duplicateClass.entries()) {
                        if(!item) {
                            await saveClass(fix[i].date, selectedType.value, fix[i].class, dayTypeForm.value);
                        } else if(selectedType.value==1 && dayTypeForm.value==="ปกติ") {
                            await deleteClass(fix[i].date);
                        };
                    };
                };
            };
        };

        for(const item of nowDayMap.name) {
            if(item.textContent == dateCount) {
                await beforeClassLoad(item);
                classLoad(nowDay);
            };
        };

        fixClass = [
            {
                date: null,
                class: null,
                subject: null,
                teacher: null,
                room: null
            },
            {
                date: null,
                class: null,
                subject: null,
                teacher: null,
                room: null
            }
        ];
        subjectChange = Array.from({length:2}, () => {
            return {
                date: null,
                class: Array(11).fill(null)
            };
        });

        for(const date of dates) {
            date.inert = false;
        };
        main.style.removeProperty("animation");
    };
});

dayTypeForm.addEventListener("change", () => {
    resetButton.style.display = "block";
    classLoad(new Date(currDate).getDay());

    if(dayTypeForm.value !== "ปกติ") {
        for(const [i, item] of cellClasses.entries()) {
            item.removeEventListener("click", clickCellClasses[i]);
            item.style.removeProperty("background-color");
            item.style.removeProperty("box-shadow");
            item.style.removeProperty("cursor");
        };
        swapButton.style.display = "none";
        submitFix.inert = false;
        submitFix.style.backgroundColor = "var(--submit_color)";
    } else {
        for(const [i, item] of cellClasses.entries()) {
            item.removeEventListener("click", clickCellClasses[i]);
            clickCellClasses[i] = () => clickFixCellClasses(item);
            item.addEventListener("click", clickCellClasses[i]);
            item.style.cursor = "pointer";
            item.style.backgroundColor = "var(--soft_soft_important)";
        };
    };
});

resetButton.addEventListener("click", async () => {
    for(const item of dayMap[new Date(currDate).getDay()].name) {
        if(item.textContent == dateCount) {
            for(const date of dates) {
                date.inert = true;
            };

            dayTypeForm.style.display = "flex";
            swapButton.innerHTML = `<img src="./assets/pictures/swap.webp" alt="">สลับกับ`;
            swapButton.style.display = "none";
            submitFix.inert = false;
            submitFix.style.backgroundColor = "var(--submit_color)";
            
            subjectChange = Array.from({length:2}, () => {
                return {
                    date: null,
                    class: Array(11).fill(null)
                };
            });
            
            if(swapMode) {
                for(const target of dates) {
                    if((target.textContent==Number(fixClass[0].date.split('-')[2])) && !(target.classList.contains("out-month"))) {  
                        await beforeClassLoad(target);
                        classLoad(new Date(fixClass[0].date).getDay());
                        break;
                    };
                };
            } else {
                await beforeClassLoad(item);
                classLoad(new Date(currDate).getDay());
            };

            fixClass = [
                {
                    date: null,
                    class: null,
                    subject: null,
                    teacher: null,
                    room: null
                },
                {
                    date: null,
                    class: null,
                    subject: null,
                    teacher: null,
                    room: null
                }
            ];

            if(dayTypeForm.value === "ปกติ") {
                for(const [i, item] of cellClasses.entries()) {
                    item.removeEventListener("click", clickCellClasses[i]);
                    clickCellClasses[i] = () => clickFixCellClasses(item);
                    item.addEventListener("click", clickCellClasses[i]);
                    item.style.cursor = "pointer";
                    item.style.backgroundColor = "var(--soft_soft_important)";
                    item.style.boxShadow = "none";
                };
            } else {
                for(const [i, item] of cellClasses.entries()) {
                    item.removeEventListener("click", clickCellClasses[i]);
                    item.style.removeProperty("cursor");
                    item.style.removeProperty("background-color");
                    item.style.removeProperty("box-shadow");
                };
            };

            swapMode = false;
            break;
        };
    };
    resetButton.style.display = "none";
});

window.addEventListener("keydown", (e) => {
    if(e.code==="Space" || e.key==="") {
        if(document.activeElement.tagName!=="INPUT" && document.activeElement.tagName!=="TEXTAREA") {
            e.preventDefault();
        };
    };
});

mon.forEach((monJr) =>
    monJr.addEventListener("click", async () => {
        if(!monJr.classList.contains("out-month") && !monJr.classList.contains("block-day")) {
            await beforeClassLoad(monJr);
            classLoad(1);
        };
    })
);
tue.forEach((tueJr) =>
    tueJr.addEventListener("click", async () => {
        if(!tueJr.classList.contains("out-month") && !tueJr.classList.contains("block-day")) {
            await beforeClassLoad(tueJr);
            classLoad(2);
        };
    })
);
wed.forEach((wedJr) =>
    wedJr.addEventListener("click", async () => {
        if(!wedJr.classList.contains("out-month") && !wedJr.classList.contains("block-day")) {
            await beforeClassLoad(wedJr);
            classLoad(3);
        };
    })
);
thu.forEach((thuJr) =>
    thuJr.addEventListener("click", async () => {
        if(!thuJr.classList.contains("out-month") && !thuJr.classList.contains("block-day")) {
            await beforeClassLoad(thuJr);
            classLoad(4);
        };
    })
);
fri.forEach((friJr) =>
    friJr.addEventListener("click", async () => {
        if(!friJr.classList.contains("out-month") && !friJr.classList.contains("block-day")) {
            await beforeClassLoad(friJr);
            classLoad(5);
        };
    })
);

formClassTypes.forEach((formClassType) =>
    formClassType.addEventListener("change", async () => {
        if(formClassType.checked) {
            for(const [i, cellTime] of cellTimes.entries()) {
                cellTime.textContent = classType[`${formClassType.value-1}`][`hour${i+1}`];
            };
            if(fixMode) {
                resetButton.style.display = "block";
            };
        };
    })
);

const classType = await loadClassType();
const dayMap = {
    1: {name: mon, nameThS: "จ.", nameThL: "จันทร์"},
    2: {name: tue, nameThS: "อ.", nameThL: "อังคาร"},
    3: {name: wed, nameThS: "พ.", nameThL: "พุธ"},
    4: {name: thu, nameThS: "พฤ.", nameThL: "พฤหัสฯ"},
    5: {name: fri, nameThS: "ศ.", nameThL: "ศุกร์"}
};

let fixClass = [
    {
        date: null,
        class: null,
        subject: null,
        teacher: null,
        room: null
    },
    {
        date: null,
        class: null,
        subject: null,
        teacher: null,
        room: null
    }
];
let subjectChange = Array.from({length:2}, () => {
    return {
        date: null,
        class: Array(11).fill(null)
    };
});

let yearCount = new Date().getFullYear()+543;
let monthNames = [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม"
];
let monthCount = new Date().getMonth();
let dateCount;
let currDate;
let term = termCheck(monthCount, yearCount);
let fixMode = false;
let swapMode = false;
let isAddHomework = false;
let isDelHomework = false;
let loadedClass;
let loadedHomework;
let preHomework;
let iFixHomework;
let clickCellClasses = Array(11);

year.textContent = yearCount;
month.textContent = monthNames[monthCount];

headerHeight();
calendarCal(monthCount, yearCount);
authChange((event, session) => checkUser(session));

let result = await loadNormalClass(term);
