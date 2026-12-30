
"use strict";

// =====================================
// BCA SEMESTER 1 STUDY APP
// =====================================

const syllabus = {
  "Fundamental of Computer": [
    "Number System",
    "Input Output Units",
    "Memory",
    "Processor",
    "Computer Architecture",
    "Computer Language",
    "Operating System",
    "Computer Generation and Classification",
    "Computer and Communication"
  ],

  "Microsoft Office 2003": [
    "Basic Office Techniques",
    "MS Word 2003",
    "MS Excel 2003",
    "MS PowerPoint 2003",
    "MS Access 2003",
    "MS Outlook 2003"
  ],

  "C Language": [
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
  ],

  "Management of Computer": [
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
};

let currentSubject = "";
let currentChapter = "";
let currentTab = "notes";
let testQuestions = [];
let userAnswers = {};
let testTimer = null;
let timeLeft = 3000;
let testSubmitted = false;

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function hideAllPages() {
  ["homePage", "subjectsPage", "chaptersPage", "studyPage", "testPage"]
    .forEach(id => $(id).classList.add("hidden"));
}

function showHome() {
  if (testTimer) clearInterval(testTimer);
  hideAllPages();
  $("homePage").classList.remove("hidden");
  renderDashboard();
}

function renderDashboard() {
  const total = Object.values(syllabus)
    .reduce((sum, chapters) => sum + chapters.length, 0);

  $("dashboard").innerHTML = `
    <div class="card">
      <h3>Study Dashboard</h3>
      <p>Total Subjects: ${Object.keys(syllabus).length}</p>
      <p>Total Chapters: ${total}</p>
      <p>Course: BCA Semester 1</p>
    </div>`;
}

function showSubjects() {
  if (testTimer) clearInterval(testTimer);
  hideAllPages();
  $("subjectsPage").classList.remove("hidden");
  renderSubjects();
}

function renderSubjects() {
  $("subjectList").innerHTML = Object.entries(syllabus).map(([subject, chapters]) => `
    <div class="card">
      <h3>${escapeHTML(subject)}</h3>
      <p>${chapters.length} Chapters</p>
      <button onclick="openSubject('${escapeHTML(subject)}')">
        Open Subject
      </button>
    </div>
  `).join("");
}

function openSubject(subject) {
  currentSubject = subject;
  hideAllPages();
  $("chaptersPage").classList.remove("hidden");
  $("subjectTitle").textContent = subject;

  $("chapterList").innerHTML = syllabus[subject].map((chapter, index) => `
    <div class="card">
      <h3>Chapter ${index + 1}</h3>
      <p>${escapeHTML(chapter)}</p>
      <button onclick="openChapter(${index})">Study Chapter</button>
    </div>
  `).join("");
}

function openChapter(index) {
  currentChapter = syllabus[currentSubject][index];
  hideAllPages();
  $("studyPage").classList.remove("hidden");
  $("chapterTitle").textContent = currentChapter;
  showTab("notes");
}

function backToChapters() {
  openSubject(currentSubject);
}

// =====================================
// CHAPTER NOTES
// =====================================

const chapterNotes = {
  "Number System": `
A number system is a method of representing numbers using symbols and rules.

Types of Number Systems:
1. Decimal Number System: Base 10, digits 0 to 9.
2. Binary Number System: Base 2, digits 0 and 1.
3. Octal Number System: Base 8, digits 0 to 7.
4. Hexadecimal Number System: Base 16, digits 0 to 9 and A to F.

Computers use the binary number system because electronic circuits work with two states, ON and OFF.

Number conversion is the process of changing a number from one number system to another.
`,

  "Input Output Units": `
Input devices are used to enter data and instructions into a computer.

Examples of input devices:
1. Keyboard
2. Mouse
3. Scanner
4. Microphone
5. Joystick
6. Barcode Reader

Output devices display the processed information.

Examples:
1. Monitor
2. Printer
3. Speaker
4. Projector
5. Plotter

Input and output devices help users communicate with the computer.
`,

  "Memory": `
Computer memory is used to store data, instructions and information.

Main Types:
1. Primary Memory
2. Secondary Memory

Primary memory includes RAM and ROM.

RAM is temporary and volatile memory. Its contents are lost when power is switched off.

ROM is non-volatile memory. It stores important instructions.

Secondary storage includes hard disks, SSDs, pen drives and optical discs.

Memory capacity is measured in bytes.
`,

  "Processor": `
The Central Processing Unit (CPU) is known as the brain of the computer.

Main components:
1. Arithmetic Logic Unit (ALU)
2. Control Unit (CU)
3. Registers

ALU performs arithmetic and logical operations.

Control Unit manages and controls computer operations.

Registers are small and fast storage locations inside the CPU.

The CPU executes instructions through the instruction cycle.
`,

  "Computer Architecture": `
Computer architecture describes the design and organization of computer components.

Main components:
1. Input Unit
2. Central Processing Unit
3. Memory Unit
4. Output Unit

The CPU contains the ALU, Control Unit and registers.

The Von Neumann architecture uses a shared memory for instructions and data.

Computer architecture explains how hardware components communicate and work together.
`,

  "Computer Language": `
Computer language is used to communicate instructions to a computer.

Main types:
1. Machine Language
2. Assembly Language
3. High-Level Language

Machine language uses binary digits.

Assembly language uses symbolic instructions.

High-level languages are easier for humans to read and write.

Examples include C, C++, Java and Python.

A compiler or interpreter translates programs into a form the computer can execute.
`,

  "Operating System": `
An Operating System is system software that manages computer hardware and software resources.

Main functions:
1. Process Management
2. Memory Management
3. File Management
4. Device Management
5. Security
6. User Interface

Types include batch, time-sharing, real-time, distributed and network operating systems.

Examples include Windows, Linux, macOS and Android.
`,

  "Computer Generation and Classification": `
Computer generations describe the development of computers over time.

First Generation: Vacuum Tubes.
Second Generation: Transistors.
Third Generation: Integrated Circuits.
Fourth Generation: Microprocessors.
Fifth Generation: Artificial Intelligence and advanced computing.

Computers can also be classified as microcomputers, minicomputers, mainframes and supercomputers.
`,

  "Computer and Communication": `
Computer communication is the exchange of information between computers and devices.

Main components:
1. Sender
2. Receiver
3. Message
4. Transmission Medium
5. Protocol

Networks may be classified as LAN, MAN and WAN.

Common network topologies include bus, star, ring, mesh and tree.

Communication protocols define the rules for data exchange.
`,

  "Basic Office Techniques": `
Microsoft Office is a collection of productivity applications.

It helps users create documents, spreadsheets, presentations and databases.

Common Office applications include Word, Excel, PowerPoint, Access and Outlook.

Basic techniques include creating, opening, saving, printing and formatting files.
`,

  "MS Word 2003": `
MS Word 2003 is a word-processing application.

It is used to create, edit, format and print documents.

Important features:
1. Text formatting
2. Page setup
3. Tables
4. Spell checking
5. Mail merge
6. Headers and footers
7. Find and Replace

It provides tools for preparing letters, reports and other documents.
`,

  "MS Excel 2003": `
MS Excel 2003 is a spreadsheet application.

It organizes information in rows and columns.

A cell is the intersection of a row and a column.

Important features:
1. Formulas
2. Functions
3. Charts
4. Sorting
5. Filtering
6. Worksheets

It is useful for calculations, data analysis and reports.
`,

  "MS PowerPoint 2003": `
MS PowerPoint 2003 is presentation software.

It is used to create slide-based presentations.

Important features:
1. Slide layouts
2. Themes and design templates
3. Animation effects
4. Slide transitions
5. Pictures and charts
6. Slide show

It is useful for teaching, meetings and business presentations.
`,

  "MS Access 2003": `
MS Access 2003 is a database management application.

It stores and manages related information.

Main objects:
1. Tables
2. Queries
3. Forms
4. Reports

Tables store records and fields.

Queries retrieve selected information.

Forms provide a convenient way to enter data.
`,

  "MS Outlook 2003": `
MS Outlook 2003 is a personal information management application.

It supports email and organization of personal information.

Main features:
1. Email
2. Calendar
3. Contacts
4. Tasks
5. Notes

It helps users manage communication and schedules.
`,

  "Introduction to C": `
C is a general-purpose procedural programming language.

It was developed by Dennis Ritchie at Bell Laboratories.

Features:
1. Simple and structured
2. Portable
3. Efficient
4. Rich set of operators
5. Supports functions and pointers

A basic C program contains header files, the main function and statements.

Example:

#include <stdio.h>
int main() {
    printf("Hello World");
    return 0;
}
`,

  "The C Declaration, Operators and Expressions": `
A declaration introduces variables and their data types.

Example:
int age;
float marks;
char grade;

Operators perform operations on operands.

Types:
1. Arithmetic
2. Relational
3. Logical
4. Assignment
5. Increment and Decrement
6. Conditional

An expression is a combination of variables, constants and operators.
`,

  "Input Output in C": `
Input and output functions allow a C program to communicate with users.

printf() displays output.

scanf() accepts input.

Example:

#include <stdio.h>
int main() {
    int age;
    printf("Enter age: ");
    scanf("%d", &age);
    printf("Age = %d", age);
    return 0;
}

Format specifiers include %d, %f, %c and %s.
`,

  "Decision Statement": `
Decision statements control program execution according to conditions.

Types:
1. if
2. if-else
3. else-if ladder
4. nested if
5. switch

Example:

if (number > 0) {
    printf("Positive");
} else {
    printf("Not Positive");
}

Conditions are evaluated to decide which statement should execute.
`,

  "Loop Control Statement": `
Loops execute a block of statements repeatedly.

Types:
1. for loop
2. while loop
3. do-while loop

A for loop is useful when the number of repetitions is known.

A while loop checks the condition before execution.

A do-while loop executes its body at least once.

break and continue are used to control loop execution.
`,

  "Arrays": `
An array stores multiple values of the same data type under one name.

Example:
int marks[5] = {70, 80, 65, 90, 75};

Array elements are accessed using indexes.

In C, array indexing starts from zero.

Types include one-dimensional and multidimensional arrays.

Arrays make it easier to process collections of similar data.
`,

  "Working with Strings and Standard Functions": `
A string in C is a sequence of characters terminated by the null character '\\0'.

Example:
char name[20] = "Student";

Common string functions:
1. strlen()
2. strcpy()
3. strcat()
4. strcmp()

These functions are declared in the string.h header file.

Strings are commonly used to store names and text.
`,

  "Pointers": `
A pointer is a variable that stores the memory address of another variable.

Example:
int number = 10;
int *ptr = &number;

The & operator obtains an address.

The * operator is used to access the value through a pointer.

Pointers are useful in arrays, functions and dynamic memory management.
`,

  "Function": `
A function is a block of code designed to perform a particular task.

Main parts:
1. Function declaration
2. Function definition
3. Function call

Types:
1. Library functions
2. User-defined functions

Functions improve code reusability, organization and readability.
`,

  "Storage Class": `
Storage classes describe the scope, lifetime and visibility of variables.

Main storage classes:
1. auto
2. register
3. static
4. extern

They determine how variables are stored and accessed during program execution.
`,

  "Preprocessor Directives": `
Preprocessor directives are instructions processed before compilation.

They begin with the # symbol.

Examples:
#include
#define
#ifdef
#ifndef
#undef

#include includes header files.

#define creates macros.

Conditional directives control compilation based on conditions.
`,

  "Structure and Union": `
Structure and union are user-defined data types in C.

A structure groups different data types under one name.

A union also groups different data types but shares memory among its members.

Structures are useful for records such as student information.

Unions are useful when memory sharing is required.
`,

  "Files": `
File handling allows a C program to store and retrieve information permanently.

Important functions:
fopen()
fclose()
fprintf()
fscanf()
fgetc()
fputc()

Common file modes include r, w and a.

Files can be used to store records even after a program ends.
`,

  "Additional Topics in C": `
Additional C topics include command-line arguments, dynamic memory allocation, recursion and bitwise operations.

Dynamic memory functions include:
malloc()
calloc()
realloc()
free()

These features help programmers write flexible and efficient programs.
`
};

// Default notes for chapters that need expanded chapter-specific content.
function getNotes(chapter) {
  if (chapterNotes[chapter]) return chapterNotes[chapter];

  return `${chapter} is an important topic in ${currentSubject}.

Introduction:
This chapter explains the basic concepts and applications of ${chapter}.

Main Topics:
1. Meaning and definition
2. Important concepts
3. Main features
4. Functions and applications
5. Advantages and limitations

Study each concept with examples and practical applications.`;
}

// =====================================
// DEFINITIONS
// =====================================

function getDefinitions(chapter, notes) {
  return [
    {
      question: "Define " + chapter + ".",
      answer: chapter + " is an important concept in " +
        currentSubject + ". It explains the basic principles, features and applications of this topic.\n\n" + notes
    },
    {
      question: "What is the main purpose of " + chapter + "?",
      answer: "The main purpose is to provide knowledge about " +
        chapter + " and explain its role, working and practical uses."
    },
    {
      question: "Explain the importance of " + chapter + ".",
      answer: chapter + " is important because it develops fundamental knowledge and helps students understand computer systems and their applications."
    },
    {
      question: "Write a short note on " + chapter + ".",
      answer: notes
    },
    {
      question: "What do you understand by " + chapter + "?",
      answer: "It refers to the concepts and principles associated with " +
        chapter + ". It is studied as part of " + currentSubject + "."
    }
  ];
}

// =====================================
// SHORT ANSWERS
// =====================================

function getShortQuestions(chapter, notes) {
  const questions = [
    {
      question: "What is " + chapter + "?",
      answer: notes
    },
    {
      question: "Why is " + chapter + " important?",
      answer: chapter + " is important because it helps us understand the basic concepts and applications of this subject."
    },
    {
      question: "Write the main features of " + chapter + ".",
      answer: "Its important features include its basic principles, functions, applications and practical uses."
    },
    {
      question: "Write a short note on " + chapter + ".",
      answer: notes
    },
    {
      question: "Mention the uses of " + chapter + ".",
      answer: "It is useful in education, practical work and understanding the concepts of " + currentSubject + "."
    }
  ];

  return Array.from({ length: 20 }, (_, i) => ({
    question: questions[i % questions.length].question,
    answer: questions[i % questions.length].answer
  }));
}

// =====================================
// LONG ANSWERS
// =====================================

function getLongQuestions(chapter, notes) {
  const answers = [
    {
      question: "Explain " + chapter + " in detail.",
      answer: `INTRODUCTION

${chapter} is an important topic in ${currentSubject}. It helps students understand the basic concepts and principles related to this subject.

DEFINITION

${chapter} refers to the concepts, methods and principles explained in this chapter.

DETAILED EXPLANATION

${notes}

IMPORTANCE

1. It develops fundamental knowledge.
2. It helps in understanding practical applications.
3. It improves technical understanding.
4. It is useful for further studies.

CONCLUSION

Thus, ${chapter} is an important topic in BCA Semester 1. Students should understand its concepts and applications clearly.`
    },
    {
      question: "Discuss the features, importance and applications of " + chapter + ".",
      answer: `INTRODUCTION

${chapter} plays an important role in ${currentSubject}.

MAIN FEATURES

1. It has specific principles and concepts.
2. It provides knowledge about the subject.
3. It helps solve related problems.
4. It has practical applications.

DETAILED EXPLANATION

${notes}

IMPORTANCE AND APPLICATIONS

1. It is useful for academic learning.
2. It develops problem-solving ability.
3. It helps in practical computer work.
4. It provides a foundation for advanced topics.

CONCLUSION

Therefore, the study of ${chapter} is useful for understanding the subject and its practical importance.`
    },
    {
      question: "Describe the concept and working of " + chapter + ".",
      answer: `INTRODUCTION

${chapter} is studied to understand an important area of ${currentSubject}.

CONCEPT

The concept of ${chapter} includes its meaning, principles and methods.

EXPLANATION

${notes}

IMPORTANT POINTS

1. Understand its definition.
2. Study its main components.
3. Learn its functions.
4. Understand its applications.
5. Practise relevant examples.

CONCLUSION

In conclusion, ${chapter} provides important knowledge and helps students develop a strong foundation in ${currentSubject}.`
    }
  ];

  return answers.map(item => ({
    question: item.question,
    answer: item.answer
  }));
}

// =====================================
// MCQ QUESTIONS
// =====================================

function getMCQQuestions(chapter, notes) {
  return [
    {
      question: "Which subject includes " + chapter + "?",
      options: [currentSubject, "Geography", "History", "Biology"],
      answer: 0,
      explanation: chapter + " is included in " + currentSubject + "."
    },
    {
      question: "What is the best way to learn " + chapter + "?",
      options: ["Study and practice", "Avoid practice", "Ignore concepts", "Skip examples"],
      answer: 0,
      explanation: "Regular study and practice help students understand the topic."
    },
    {
      question: "Which level of study includes this chapter?",
      options: ["BCA Semester 1", "Only postgraduate research", "School sports", "None"],
      answer: 0,
      explanation: "This chapter is part of the study content in this app."
    },
    {
      question: "What should be understood first?",
      options: ["Basic concepts", "Unrelated topics", "Only conclusions", "Nothing"],
      answer: 0,
      explanation: "Basic concepts form the foundation of a chapter."
    },
    {
      question: "Which method improves understanding?",
      options: ["Reading and practice", "Guessing only", "Ignoring notes", "Avoiding revision"],
      answer: 0,
      explanation: "Reading, practice and revision improve learning."
    }
  ].map(item => ({
    ...item,
    chapter: chapter
  }));
}

// =====================================
// DISPLAY STUDY CONTENT
// =====================================

function showTab(tab) {
  currentTab = tab;
  const notes = getNotes(currentChapter);
  let items = [];

  if (tab === "notes") {
    $("studyContent").innerHTML = `
      <div class="study-item">
        <h3>Chapter Notes</h3>
        <p>${escapeHTML(notes).replace(/\n/g, "<br>")}</p>
      </div>`;
    return;
  }

  if (tab === "definitions") {
    items = getDefinitions(currentChapter, notes);
  } else if (tab === "short") {
    items = getShortQuestions(currentChapter, notes);
  } else if (tab === "long") {
    items = getLongQuestions(currentChapter, notes);
  } else if (tab === "mcq") {
    items = getMCQQuestions(currentChapter, notes);
  }

  $("studyContent").innerHTML = items.map((item, index) => {
    if (tab === "mcq") {
      return `
        <div class="study-item">
          <h3>MCQ ${index + 1}</h3>
          <p class="question">${escapeHTML(item.question)}</p>
          ${item.options.map((option, i) => `
            <p>${String.fromCharCode(65 + i)}. ${escapeHTML(option)}</p>
          `).join("")}
          <details>
            <summary>Show Answer</summary>
            <p>Correct Answer: ${escapeHTML(item.options[item.answer])}</p>
            <p>${escapeHTML(item.explanation)}</p>
          </details>
        </div>`;
    }

    return `
      <div class="study-item">
        <h3>${tab === "long" ? "Long Answer" :
          tab === "short" ? "Short Answer" : "Definition"} ${index + 1}</h3>
        <p class="question">${escapeHTML(item.question)}</p>
        <details>
          <summary>Show Answer</summary>
          <p>${escapeHTML(item.answer).replace(/\n/g, "<br>")}</p>
        </details>
      </div>`;
  }).join("");
}

// =====================================
// PRACTICE TEST
// =====================================

function showTest() {
  if (testTimer) clearInterval(testTimer);
  hideAllPages();
  $("testPage").classList.remove("hidden");

  $("testSubject").innerHTML =
    '<option value="all">All Subjects</option>' +
    Object.keys(syllabus).map(subject =>
      `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`
    ).join("");

  $("testContent").innerHTML = `
    <div class="card">
      <h3>Practice Test</h3>
      <p>50 Questions | 50 Minutes</p>
      <p>Select a subject and start your test.</p>
    </div>`;
}

function shuffleArray(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function startTest() {
  const selected = $("testSubject").value;
  let pool = [];

  Object.entries(syllabus).forEach(([subject, chapters]) => {
    if (selected !== "all" && selected !== subject) return;

    chapters.forEach(chapter => {
      const oldSubject = currentSubject;
      currentSubject = subject;
      pool.push(...getMCQQuestions(chapter, getNotes(chapter)));
      currentSubject = oldSubject;
    });
  });

  // Ensure at least 50 questions are available.
  while (pool.length < 50) {
    pool = pool.concat(pool);
  }

  testQuestions = shuffleArray(pool).slice(0, 50);
  userAnswers = {};
  timeLeft = 3000;
  testSubmitted = false;

  if (testTimer) clearInterval(testTimer);

  renderTest();

  testTimer = setInterval(() => {
    if (testSubmitted) return;

    timeLeft--;
    const timer = $("testTimer");
    if (timer) timer.textContent = formatTime(timeLeft);

    if (timeLeft <= 0) submitTest();
  }, 1000);
}

function formatTime(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" + String(seconds % 60).padStart(2, "0");
}

function renderTest() {
  let html = `
    <div class="card">
      <h3>Practice Test</h3>
      <p>Time Remaining: <strong id="testTimer">50:00</strong></p>
      <p>Total Questions: 50</p>
    </div>`;

  testQuestions.forEach((item, index) => {
    html += `
      <div class="study-item">
        <h3>Question ${index + 1}</h3>
        <p class="question">${escapeHTML(item.question)}</p>
        ${item.options.map((option, i) => `
          <label>
            <input type="radio"
              name="question${index}"
              value="${i}"
              onchange="userAnswers[${index}] = ${i}">
            ${String.fromCharCode(65 + i)}. ${escapeHTML(option)}
          </label><br>
        `).join("")}
      </div>`;
  });

  html += `
    <div class="card">
      <button onclick="submitTest()">Submit Test</button>
    </div>`;

  $("testContent").innerHTML = html;
}

function submitTest() {
  if (testSubmitted || !testQuestions.length) return;
  testSubmitted = true;

  if (testTimer) {
    clearInterval(testTimer);
    testTimer = null;
  }

  let score = 0;
  let attempted = 0;

  testQuestions.forEach((item, index) => {
    if (userAnswers[index] !== undefined) {
      attempted++;
      if (userAnswers[index] === item.answer) score++;
    }
  });

  const wrong = attempted - score;
  const unanswered = 50 - attempted;

  let html = `
    <div class="card">
      <h2>Test Result</h2>
      <h3>Score: ${score}/50</h3>
      <p>Correct: ${score}</p>
      <p>Wrong: ${wrong}</p>
      <p>Unanswered: ${unanswered}</p>
      <p>Percentage: ${(score / 50 * 100).toFixed(2)}%</p>
      <button onclick="startTest()">Try Again</button>
      <button onclick="showHome()">Home</button>
    </div>
    <h2>Answer Review</h2>`;

  testQuestions.forEach((item, index) => {
    const selected = userAnswers[index];

    html += `
      <div class="study-item">
        <h3>Question ${index + 1}</h3>
        <p>${escapeHTML(item.question)}</p>
        <p>Your Answer: ${selected === undefined ?
          "Not Attempted" : escapeHTML(item.options[selected])}</p>
        <p>Correct Answer: ${escapeHTML(item.options[item.answer])}</p>
        <p>${selected === item.answer ? "Correct" : "Incorrect"}</p>
        <p>${escapeHTML(item.explanation)}</p>
      </div>`;
  });

  $("testContent").innerHTML = html;
}

// =====================================
// START APP
// =====================================

document.addEventListener("DOMContentLoaded", () => {
  renderDashboard();
  showHome();
});
