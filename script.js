
const subjects = [
    {
        name: "Fundamental of Computer",
        chapters: [
            "Number System",
            "Input Output Units",
            "Memory",
            "Processor",
            "Computer Architecture",
            "Computer Language",
            "Operating System",
            "Computer Generation and Classification",
            "Computer and Communication"
        ]
    },
    {
        name: "Microsoft Office 2003",
        chapters: [
            "Basic Office Techniques",
            "MS Word 2003",
            "MS Excel 2003",
            "MS PowerPoint 2003",
            "MS Access 2003",
            "MS Outlook 2003"
        ]
    },
    {
        name: "C Language",
        chapters: [
            "Introduction to C",
            "The C Declaration, Operators and Expressions",
            "Input Output in C",
            "Decision Statement",
            "Loop Control Statement",
            "Arrays",
            "Working with Strings and Standard Functions",
            "Pointers",
            "Function",
            "Storage Class",
            "Preprocessor Directives",
            "Structure and Union",
            "Files",
            "Additional Topics in C"
        ]
    },
    {
        name: "Management of Computer",
        chapters: [
            "Introduction to Management",
            "Nature and Importance of Management",
            "Principles of Management",
            "Functions of Management",
            "Planning",
            "Organizing",
            "Staffing",
            "Directing and Leadership",
            "Coordination and Controlling",
            "Decision Making"
        ]
    }
];

let currentSubject = "";
let currentChapter = "";
let testQuestions = [];
let testSubmitted = false;

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function openSubjects() {
    showPage("subjectsPage");
}

function loadSubjects() {
    const list = document.getElementById("subjectsList");
    list.innerHTML = "";

    subjects.forEach(subject => {
        const card = document.createElement("div");
        card.className = "subject-card";
        card.innerHTML = `
            <h3>${subject.name}</h3>
            <p>${subject.chapters.length} Chapters</p>
            <button type="button">Open Subject</button>
        `;

        card.addEventListener("click", () => {
            openSubject(subject.name);
        });

        list.appendChild(card);
    });
}

function openSubject(subjectName) {
    currentSubject = subjectName;

    const subject = subjects.find(s => s.name === subjectName);
    if (!subject) return;

    document.getElementById("subjectTitle").textContent = subject.name;

    const list = document.getElementById("chaptersList");
    list.innerHTML = "";

    subject.chapters.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "chapter-card";
        card.innerHTML = `
            <h3>Chapter ${index + 1}: ${chapter}</h3>
            <p>Notes and Questions</p>
        `;

        card.addEventListener("click", () => openChapter(chapter));
        list.appendChild(card);
    });

    showPage("chaptersPage");
}

function openChapter(chapterName) {
    currentChapter = chapterName;

    document.getElementById("chapterTitle").textContent = chapterName;

    loadStudyContent();
    showPage("studyPage");
    showTab("notes");
}

function showTab(tabName) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).classList.add("active");
}

function loadStudyContent() {
    document.getElementById("notes").innerHTML =
        getNotes(currentSubject, currentChapter);

    document.getElementById("definitions").innerHTML =
        getDefinitions(currentChapter);

    document.getElementById("short").innerHTML =
        getShortQuestions(currentChapter);

    document.getElementById("long").innerHTML =
        getLongQuestions(currentChapter);

    document.getElementById("mcq").innerHTML =
        getMCQQuestions(currentChapter);
}

function getNotes(subject, chapter) {
    return `
        <h3>${chapter}</h3>
        <p><b>Introduction:</b> ${chapter} is an important topic in
        ${subject}. It helps students understand the basic concepts
        and practical applications of this subject.</p>

        <h3>Importance</h3>
        <p>This topic is useful for understanding the subject in detail.
        It also helps students prepare for examinations and develop
        their knowledge.</p>

        <h3>Conclusion</h3>
        <p>Thus, ${chapter} is an important part of the BCA Semester 1
        syllabus. Students should understand its concepts carefully.</p>
    `;
}

function getDefinitions(chapter) {
    const definitions = [
        ["Computer", "A computer is an electronic device that accepts data, processes it and produces meaningful information."],
        ["Data", "Data refers to raw facts and figures that can be processed by a computer."],
        ["Information", "Information is processed data that has meaning and usefulness."],
        ["Hardware", "Hardware refers to the physical components of a computer system."],
        ["Software", "Software is a collection of programs and instructions that tell a computer what to do."]
    ];

    return definitions.map((item, index) => `
        <div class="question-card">
            <h3>${index + 1}. ${item[0]}</h3>
            <p>${item[1]}</p>
        </div>
    `).join("");
}

function getShortQuestions(chapter) {
    const questions = [
        ["What is a computer?", "A computer is an electronic device that processes data and produces information."],
        ["What is data?", "Data means raw facts and figures."],
        ["What is information?", "Information is processed data that has meaning."],
        ["What is hardware?", "Hardware means the physical parts of a computer."],
        ["What is software?", "Software is a collection of computer programs."]
    ];

    return questions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q[0]}</h3>
            <p><b>Answer:</b> ${q[1]}</p>
        </div>
    `).join("");
}

function getLongQuestions(chapter) {
    const questions = [
        ["Explain the importance of computers.",
         "Computers are important in modern life. They are used in education, business, banking, communication, science and research. They process large amounts of data quickly and accurately. Computers also help in storing information, preparing documents and solving complex problems. Therefore, computers play an important role in modern society."],

        ["Explain the characteristics of a computer.",
         "The main characteristics of a computer are speed, accuracy, diligence, storage capacity, automation and versatility. A computer can perform calculations very quickly and produce accurate results when correct data and instructions are provided. It can store a large amount of information and perform repeated tasks without getting tired. These characteristics make computers useful in many fields."],

        ["Write the advantages and disadvantages of computers.",
         "Advantages: Computers perform tasks quickly, store large amounts of data, improve communication and help in education and research. They also reduce repetitive manual work. Disadvantages: Computers depend on electricity, require correct instructions, may create security and privacy risks, and cannot independently understand every real-world situation."]
    ];

    return questions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q[0]}</h3>
            <p><b>Answer:</b> ${q[1]}</p>
        </div>
    `).join("");
}

function getMCQQuestions(chapter) {
    const questions = [
        {
            q: "What is the full form of CPU?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing Unit"],
            answer: 0
        },
        {
            q: "Which device is used to input data?",
            options: ["Monitor", "Keyboard", "Printer", "Speaker"],
            answer: 1
        },
        {
            q: "Which is an output device?",
            options: ["Mouse", "Keyboard", "Monitor", "Scanner"],
            answer: 2
        },
        {
            q: "Which part performs arithmetic operations?",
            options: ["ALU", "Monitor", "Keyboard", "Mouse"],
            answer: 0
        },
        {
            q: "Which memory is temporary?",
            options: ["ROM", "RAM", "Hard Disk", "DVD"],
            answer: 1
        }
    ];

    return questions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q.q}</h3>
            ${q.options.map((option, i) => `
                <label>
                    <input type="radio" name="mcq${index}" value="${i}">
                    ${option}
                </label>
            `).join("")}
            <button type="button" onclick="checkMCQ(${index}, ${q.answer})">
                Check Answer
            </button>
            <p id="mcqResult${index}"></p>
        </div>
    `).join("");
}

function checkMCQ(questionIndex, correctAnswer) {
    const selected = document.querySelector(
        `input[name="mcq${questionIndex}"]:checked`
    );

    const result = document.getElementById(`mcqResult${questionIndex}`);

    if (!selected) {
        result.textContent = "Please select an answer.";
        return;
    }

    if (Number(selected.value) === correctAnswer) {
        result.textContent = "Correct Answer!";
    } else {
        result.textContent = "Incorrect. Correct option: " +
            (correctAnswer + 1);
    }
}

function startTest() {
    testQuestions = [];

    const allQuestions = [
        {
            q: "What is the full form of CPU?",
            options: ["Central Processing Unit", "Central Program Unit", "Computer Personal Unit", "Control Program Unit"],
            answer: 0
        },
        {
            q: "Which is an input device?",
            options: ["Monitor", "Printer", "Keyboard", "Speaker"],
            answer: 2
        },
        {
            q: "Which memory is volatile?",
            options: ["ROM", "RAM", "DVD", "Hard Disk"],
            answer: 1
        },
        {
            q: "Which language is used for system programming?",
            options: ["C", "HTML", "CSS", "XML"],
            answer: 0
        },
        {
            q: "Which software manages computer hardware?",
            options: ["MS Word", "Operating System", "Paint", "Calculator"],
            answer: 1
        }
    ];

    for (let i = 0; i < 50; i++) {
        testQuestions.push(allQuestions[i % allQuestions.length]);
    }

    testSubmitted = false;
    renderTest();
}

function renderTest() {
    const area = document.getElementById("testArea");

    area.innerHTML = testQuestions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q.q}</h3>
            ${q.options.map((option, i) => `
                <label>
                    <input type="radio" name="test${index}" value="${i}">
                    ${option}
                </label>
            `).join("")}
        </div>
    `).join("") + `
        <button class="primary-btn" onclick="submitTest()">
            Submit Test
        </button>
        <div id="testResult"></div>
    `;
}

function submitTest() {
    if (testSubmitted) return;

    let score = 0;

    testQuestions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="test${index}"]:checked`
        );

        if (selected && Number(selected.value) === q.answer) {
            score++;
        }
    });

    testSubmitted = true;

    document.getElementById("testResult").innerHTML = `
        <h2>Your Result</h2>
        <p>Total Questions: ${testQuestions.length}</p>
        <p>Correct Answers: ${score}</p>
        <p>Wrong or Unanswered: ${testQuestions.length - score}</p>
    `;
}

document.addEventListener("DOMContentLoaded", () => {
    loadSubjects();

    document.querySelector(
        'button[onclick="showPage(\'testPage\')"]'
    ).addEventListener("click", startTest);
});
