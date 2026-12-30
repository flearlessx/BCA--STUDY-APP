
// ==========================================
// BCA STUDY APP - SEMESTER 1
// Complete Subject and Chapter System
// ==========================================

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

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    if (pageId === "testPage") {
        startTest();
    }
}

// ==========================================
// SUBJECTS
// ==========================================

function loadSubjects() {
    const list = document.getElementById("subjectsList");

    if (!list) return;

    list.innerHTML = "";

    subjects.forEach(subject => {
        const card = document.createElement("div");
        card.className = "subject-card";

        const heading = document.createElement("h3");
        heading.textContent = subject.name;

        const description = document.createElement("p");
        description.textContent =
            subject.chapters.length + " Chapters";

        const button = document.createElement("button");
        button.textContent = "Open Subject";

        button.addEventListener("click", () => {
            openSubject(subject.name);
        });

        card.append(heading, description, button);

        card.addEventListener("click", event => {
            if (event.target !== button) {
                openSubject(subject.name);
            }
        });

        list.appendChild(card);
    });
}

function openSubject(subjectName) {
    currentSubject = subjectName;

    const subject = subjects.find(
        item => item.name === subjectName
    );

    if (!subject) return;

    document.getElementById("subjectTitle").textContent =
        subject.name;

    const list = document.getElementById("chaptersList");
    list.innerHTML = "";

    subject.chapters.forEach((chapter, index) => {
        const card = document.createElement("div");
        card.className = "chapter-card";

        card.innerHTML = `
            <h3>Chapter ${index + 1}: ${chapter}</h3>
            <p>Read Notes and Questions</p>
        `;

        card.addEventListener("click", () => {
            openChapter(chapter);
        });

        list.appendChild(card);
    });

    showPage("chaptersPage");
}

// ==========================================
// CHAPTER SYSTEM
// ==========================================

function openChapter(chapterName) {
    currentChapter = chapterName;

    document.getElementById("chapterTitle").textContent =
        chapterName;

    loadStudyContent();

    showPage("studyPage");
    showTab("notes");
}

// ==========================================
// STUDY TABS
// ==========================================

function showTab(tabName) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    const selectedTab = document.getElementById(tabName);

    if (selectedTab) {
        selectedTab.classList.add("active");
    }
}

function loadStudyContent() {
    document.getElementById("notes").innerHTML =
        getNotes(currentSubject, currentChapter);

    document.getElementById("definitions").innerHTML =
        getDefinitions();

    document.getElementById("short").innerHTML =
        getShortQuestions();

    document.getElementById("long").innerHTML =
        getLongQuestions();

    document.getElementById("mcq").innerHTML =
        getMCQQuestions();
}

// ==========================================
// CHAPTER NOTES
// ==========================================

function getNotes(subject, chapter) {
    const content = {
        "Number System": `
            <h3>Introduction</h3>
            <p>A number system is a method of representing numbers
            using a set of symbols or digits. Computers use different
            number systems to represent and process data.</p>

            <h3>Types of Number Systems</h3>
            <ol>
                <li><b>Decimal:</b> Base 10, digits 0 to 9.</li>
                <li><b>Binary:</b> Base 2, digits 0 and 1.</li>
                <li><b>Octal:</b> Base 8, digits 0 to 7.</li>
                <li><b>Hexadecimal:</b> Base 16, digits 0 to 9 and A to F.</li>
            </ol>

            <h3>Importance</h3>
            <p>The binary number system is important because digital
            computers work internally with two states, represented
            by 0 and 1.</p>

            <h3>Conclusion</h3>
            <p>Number systems are the foundation of computer data
            representation and digital processing.</p>
        `,
        "Introduction to C": `
            <h3>Introduction</h3>
            <p>C is a general-purpose, procedural programming language.
            It was developed by Dennis Ritchie at Bell Laboratories.</p>

            <h3>Features of C</h3>
            <ol>
                <li>Simple and efficient.</li>
                <li>Structured programming support.</li>
                <li>Portable language.</li>
                <li>Rich set of operators.</li>
                <li>Supports pointers and functions.</li>
            </ol>

            <h3>Basic Structure of a C Program</h3>
            <pre>
#include &lt;stdio.h&gt;

int main()
{
    printf("Hello World");
    return 0;
}
            </pre>

            <h3>Conclusion</h3>
            <p>C is widely used for learning programming and
            developing system software.</p>
        `,
        "Arrays": `
            <h3>Introduction</h3>
            <p>An array is a collection of elements of the same data
            type stored in consecutive memory locations.</p>

            <h3>Declaration</h3>
            <pre>int marks[5];</pre>

            <h3>Initialization</h3>
            <pre>int marks[5] = {10, 20, 30, 40, 50};</pre>

            <h3>Characteristics</h3>
            <ol>
                <li>Stores multiple values.</li>
                <li>All elements have the same data type.</li>
                <li>Elements are accessed using indexes.</li>
                <li>Array indexing starts from zero in C.</li>
            </ol>

            <h3>Conclusion</h3>
            <p>Arrays make it easier to store and process collections
            of similar data.</p>
        `
    };

    if (content[chapter]) {
        return content[chapter];
    }

    return `
        <h3>Introduction to ${chapter}</h3>
        <p>${chapter} is an important topic in
        ${subject}. It is included in the BCA Semester 1
        syllabus and helps students understand the subject.</p>

        <h3>Meaning and Concept</h3>
        <p>This chapter explains the basic concepts, terminology
        and applications related to ${chapter}.</p>

        <h3>Importance</h3>
        <p>Understanding this topic helps students develop
        subject knowledge and prepare for examinations.</p>

        <h3>Conclusion</h3>
        <p>${chapter} is an important part of the subject.
        Students should understand its concepts and applications.</p>
    `;
}

// ==========================================
// DEFINITIONS
// ==========================================

function getDefinitions() {
    const data = [
        ["Computer", "An electronic device that accepts data, processes it and produces information."],
        ["Data", "Raw facts and figures that have not yet been processed."],
        ["Information", "Processed data that has meaning and usefulness."],
        ["Hardware", "The physical components of a computer system."],
        ["Software", "A collection of programs and instructions."],
        ["CPU", "The Central Processing Unit is the main processing unit of a computer."],
        ["RAM", "Random Access Memory is temporary primary memory."],
        ["ROM", "Read Only Memory stores permanent instructions."],
        ["Operating System", "System software that manages hardware and software resources."],
        ["Algorithm", "A finite sequence of steps used to solve a problem."],
        ["Program", "A set of instructions written to perform a task."],
        ["Compiler", "A program that translates source code into machine code or another target form."],
        ["Variable", "A named memory location used to store a value."],
        ["Constant", "A value that does not change during program execution."],
        ["Array", "A collection of elements of the same data type."],
        ["Function", "A reusable block of code that performs a specific task."],
        ["Pointer", "A variable that stores the address of another variable."],
        ["Database", "An organized collection of related data."],
        ["Network", "A group of connected computers that can share resources."],
        ["Management", "The process of planning, organizing, directing and controlling resources."]
    ];

    return data.map((item, index) => `
        <div class="question-card">
            <h3>${index + 1}. ${item[0]}</h3>
            <p><b>Definition:</b> ${item[1]}</p>
        </div>
    `).join("");
}

// ==========================================
// SHORT QUESTIONS
// ==========================================

function getShortQuestions() {
    const data = [
        ["What is a computer?", "A computer is an electronic device that accepts data, processes it and produces information."],
        ["What is hardware?", "Hardware refers to the physical parts of a computer."],
        ["What is software?", "Software is a collection of programs and instructions."],
        ["What is CPU?", "CPU stands for Central Processing Unit. It processes instructions."],
        ["What is RAM?", "RAM is temporary memory used to store data currently being processed."],
        ["What is ROM?", "ROM is non-volatile memory used to store permanent instructions."],
        ["What is an operating system?", "An operating system manages computer hardware and software resources."],
        ["What is an input device?", "An input device is used to enter data into a computer."],
        ["What is an output device?", "An output device presents processed information to the user."],
        ["What is a number system?", "A number system is a method of representing numbers using digits."],
        ["What is binary?", "Binary is a base-2 number system using 0 and 1."],
        ["What is a program?", "A program is a set of instructions used to perform a task."],
        ["What is an algorithm?", "An algorithm is a finite sequence of steps to solve a problem."],
        ["What is a variable?", "A variable is a named memory location used to store a value."],
        ["What is a constant?", "A constant is a fixed value that does not change during execution."],
        ["What is an array?", "An array stores multiple values of the same data type."],
        ["What is a function?", "A function is a reusable block of code that performs a task."],
        ["What is a pointer?", "A pointer stores the memory address of another variable."],
        ["What is a database?", "A database is an organized collection of related data."],
        ["What is management?", "Management is the process of planning, organizing, directing and controlling resources."]
    ];

    return data.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q[0]}</h3>
            <p><b>Answer:</b> ${q[1]}</p>
        </div>
    `).join("");
}

// ==========================================
// LONG QUESTIONS
// ==========================================

function getLongQuestions() {
    const data = [
        {
            q: "Explain the characteristics of a computer.",
            a: `
                <h4>Introduction</h4>
                <p>A computer is an electronic device that accepts
                data, processes it according to instructions and
                produces meaningful information. Computers are
                widely used because of their powerful characteristics.</p>

                <h4>1. Speed</h4>
                <p>A computer can perform millions or billions of
                operations in a very short period of time.</p>

                <h4>2. Accuracy</h4>
                <p>A computer produces accurate results when the
                supplied data and instructions are correct.</p>

                <h4>3. Diligence</h4>
                <p>A computer can perform repetitive tasks without
                getting tired or losing concentration.</p>

                <h4>4. Storage Capacity</h4>
                <p>It can store a large amount of data and retrieve
                it whenever required.</p>

                <h4>5. Versatility</h4>
                <p>A computer can perform different types of tasks,
                including calculations, communication and document
                preparation.</p>

                <h4>6. Automation</h4>
                <p>After receiving instructions, a computer can
                perform tasks automatically.</p>

                <h4>Conclusion</h4>
                <p>Speed, accuracy, diligence, storage, versatility
                and automation make computers useful in almost
                every field of modern life.</p>
            `
        },
        {
            q: "Explain the different types of software.",
            a: `
                <h4>Introduction</h4>
                <p>Software is a collection of programs and instructions
                that tells a computer how to perform different tasks.
                It cannot be touched physically.</p>

                <h4>1. System Software</h4>
                <p>System software manages computer hardware and
                provides a platform for application programs.</p>
                <p>Examples include operating systems, device drivers
                and language translators.</p>

                <h4>2. Application Software</h4>
                <p>Application software is designed to perform
                specific tasks for users.</p>
                <p>Examples include MS Word, MS Excel and web browsers.</p>

                <h4>3. Utility Software</h4>
                <p>Utility software helps maintain, protect and
                optimize computer systems.</p>

                <h4>Conclusion</h4>
                <p>System, application and utility software work
                together to make a computer useful and efficient.</p>
            `
        },
        {
            q: "Explain the functions of an operating system.",
            a: `
                <h4>Introduction</h4>
                <p>An operating system is system software that acts
                as an interface between the user and computer
                hardware.</p>

                <h4>1. Process Management</h4>
                <p>It manages running programs and allocates
                processor time to processes.</p>

                <h4>2. Memory Management</h4>
                <p>It manages main memory and allocates memory
                to different programs.</p>

                <h4>3. File Management</h4>
                <p>It creates, stores, organizes and manages files
                and directories.</p>

                <h4>4. Device Management</h4>
                <p>It controls input and output devices through
                device drivers.</p>

                <h4>5. Security</h4>
                <p>It provides user authentication and access
                control features.</p>

                <h4>6. User Interface</h4>
                <p>It provides a way for users to interact with
                the computer, such as a graphical or command-line
                interface.</p>

                <h4>Conclusion</h4>
                <p>The operating system manages resources and
                provides an environment in which applications
                can run.</p>
            `
        }
    ];

    return data.map((item, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${item.q}</h3>
            <p><b>Answer:</b></p>
            ${item.a}
        </div>
    `).join("");
}

// ==========================================
// MCQ QUESTIONS
// ==========================================

function getMCQQuestions() {
    const questions = [
        {
            q: "What is the full form of CPU?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing Unit"],
            answer: 0
        },
        {
            q: "Which number system uses 0 and 1?",
            options: ["Decimal", "Binary", "Octal", "Hexadecimal"],
            answer: 1
        },
        {
            q: "Which is an input device?",
            options: ["Monitor", "Printer", "Keyboard", "Speaker"],
            answer: 2
        },
        {
            q: "Which is an output device?",
            options: ["Mouse", "Keyboard", "Monitor", "Scanner"],
            answer: 2
        },
        {
            q: "Which memory is volatile?",
            options: ["ROM", "RAM", "DVD", "Hard Disk"],
            answer: 1
        },
        {
            q: "Who developed C language?",
            options: ["Charles Babbage", "Dennis Ritchie", "James Gosling", "Bill Gates"],
            answer: 1
        },
        {
            q: "Which symbol ends a C statement?",
            options: [":", ";", ".", ","],
            answer: 1
        },
        {
            q: "Which keyword declares an integer in C?",
            options: ["float", "char", "int", "double"],
            answer: 2
        },
        {
            q: "Which function displays output in C?",
            options: ["scanf()", "printf()", "main()", "input()"],
            answer: 1
        },
        {
            q: "Which software manages computer resources?",
            options: ["MS Word", "Operating System", "Paint", "Calculator"],
            answer: 1
        },
        {
            q: "Which application is used for spreadsheets?",
            options: ["MS Word", "MS Excel", "MS Paint", "Notepad"],
            answer: 1
        },
        {
            q: "Which application is used to create presentations?",
            options: ["MS Access", "MS Excel", "MS PowerPoint", "MS Outlook"],
            answer: 2
        },
        {
            q: "Which data structure stores same-type elements?",
            options: ["Array", "Function", "Pointer", "File"],
            answer: 0
        },
        {
            q: "Which loop checks its condition before execution?",
            options: ["do-while", "while", "Both always execute first", "None"],
            answer: 1
        },
        {
            q: "Which management function sets objectives?",
            options: ["Planning", "Controlling", "Staffing", "Directing"],
            answer: 0
        },
        {
            q: "Which is a programming language?",
            options: ["Windows", "C", "MS Word", "Printer"],
            answer: 1
        },
        {
            q: "Which operator is used for equality comparison in C?",
            options: ["=", "==", "!=", ">="],
            answer: 1
        },
        {
            q: "Which header file is used for printf()?",
            options: ["stdlib.h", "string.h", "stdio.h", "math.h"],
            answer: 2
        },
        {
            q: "Which key is commonly used to save a document?",
            options: ["Ctrl + S", "Ctrl + P", "Ctrl + X", "Ctrl + Z"],
            answer: 0
        },
        {
            q: "What is the first step of management?",
            options: ["Planning", "Controlling", "Staffing", "Reporting"],
            answer: 0
        }
    ];

    return questions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q.q}</h3>
            ${q.options.map((option, i) => `
                <label>
                    <input type="radio"
                    name="mcq${index}"
                    value="${i}">
                    ${option}
                </label>
            `).join("")}

            <button type="button"
            onclick="checkMCQ(${index}, ${q.answer})">
                Check Answer
            </button>

            <p id="mcqResult${index}"></p>
        </div>
    `).join("");
}

function checkMCQ(index, answer) {
    const selected = document.querySelector(
        `input[name="mcq${index}"]:checked`
    );

    const result = document.getElementById(
        `mcqResult${index}`
    );

    if (!selected) {
        result.textContent = "Please select an option.";
        return;
    }

    if (Number(selected.value) === answer) {
        result.textContent = "Correct Answer!";
    } else {
        result.textContent =
            "Incorrect. Correct answer: " +
            (answer + 1);
    }
}

// ==========================================
// ONLINE TEST
// ==========================================

function startTest() {
    const questions = [
        {
            q: "What is the full form of CPU?",
            options: ["Central Processing Unit", "Central Program Unit", "Computer Personal Unit", "Control Unit"],
            answer: 0
        },
        {
            q: "Which number system is used internally by computers?",
            options: ["Decimal", "Binary", "Octal", "Roman"],
            answer: 1
        },
        {
            q: "Who developed C language?",
            options: ["Dennis Ritchie", "James Gosling", "Charles Babbage", "Alan Turing"],
            answer: 0
        },
        {
            q: "Which is a volatile memory?",
            options: ["ROM", "RAM", "DVD", "Hard Disk"],
            answer: 1
        },
        {
            q: "Which application is used for presentations?",
            options: ["MS Word", "MS Excel", "MS PowerPoint", "MS Access"],
            answer: 2
        },
        {
            q: "Which keyword is used to declare an integer?",
            options: ["char", "int", "float", "void"],
            answer: 1
        },
        {
            q: "Which function is used to display output in C?",
            options: ["scanf()", "printf()", "get()", "input()"],
            answer: 1
        },
        {
            q: "Which management function involves setting goals?",
            options: ["Planning", "Controlling", "Staffing", "Directing"],
            answer: 0
        },
        {
            q: "Which is an input device?",
            options: ["Monitor", "Printer", "Keyboard", "Speaker"],
            answer: 2
        },
        {
            q: "Which symbol ends a C statement?",
            options: [":", ";", ".", ","],
            answer: 1
        }
    ];

    testQuestions = [];

    for (let i = 0; i < 50; i++) {
        testQuestions.push(questions[i % questions.length]);
    }

    testSubmitted = false;
    renderTest();
}

function renderTest() {
    const area = document.getElementById("testArea");

    if (!area) return;

    area.innerHTML = testQuestions.map((q, index) => `
        <div class="question-card">
            <h3>Q${index + 1}. ${q.q}</h3>

            ${q.options.map((option, i) => `
                <label>
                    <input type="radio"
                    name="test${index}"
                    value="${i}">
                    ${option}
                </label>
            `).join("")}
        </div>
    `).join("") + `
        <button class="primary-btn"
        type="button"
        onclick="submitTest()">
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
        <div class="question-card">
            <h2>Your Test Result</h2>
            <h3>Correct Answers: ${score}</h3>
            <h3>Wrong or Unanswered: ${50 - score}</h3>
            <h3>Total Questions: 50</h3>
            <h3>Percentage: ${score * 2}%</h3>
        </div>
    `;
}

// ==========================================
// APP START
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    loadSubjects();
});
