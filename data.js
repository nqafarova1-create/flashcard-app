const rawCards = [
  {
    id: 1,
    category: "HTML",
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language.",
  },
  {
    id: 2,
    category: "JavaScript",
    question: "What is the difference between 'let' and 'const' in JavaScript?",
    answer:
      "'let' allows reassignment, while 'const' cannot be reassigned. Both are block-scoped.",
  },
  {
    id: 3,
    category: "CSS",
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets.",
  },
  {
    id: 4,
    category: "Geography",
    question: "What is the capital of France?",
    answer: "Paris.",
  },
  {
    id: 5,
    category: "JavaScript",
    question: "What is a closure in JavaScript?",
    answer:
      "A function that remembers variables from its outer scope, even after the outer function has finished.",
  },
  {
    id: 6,
    category: "HTML",
    question: "What does DOM stand for?",
    answer: "Document Object Model.",
  },
  {
    id: 7,
    category: "Mathematics",
    question: "What is the Pythagorean theorem?",
    answer: "In a right triangle, a² + b² = c², where c is the hypotenuse.",
  },
  {
    id: 8,
    category: "JavaScript",
    question: "What is the difference between '==' and '===' in JavaScript?",
    answer:
      "'==' compares values with type conversion, while '===' compares both value and data type.",
  },
  {
    id: 9,
    category: "CSS",
    question: "What is Flexbox used for in CSS?",
    answer:
      "A CSS layout model that distributes space and aligns items in a container.",
  },
  {
    id: 10,
    category: "Literature",
    question: "Who wrote 'Romeo and Juliet'?",
    answer: "William Shakespeare.",
  },
  {
    id: 11,
    category: "JavaScript",
    question: "What is the purpose of the 'async' keyword in JavaScript?",
    answer: "It declares an asynchronous function that returns a Promise.",
  },
  {
    id: 12,
    category: "HTML",
    question: "What is semantic HTML?",
    answer:
      "HTML that uses meaningful elements such as header, main, article and footer.",
  },
  {
    id: 13,
    category: "CSS",
    question: "What are the four parts of the CSS box model?",
    answer: "Content, padding, border and margin.",
  },
  {
    id: 14,
    category: "CSS",
    question: "What is a CSS class selector?",
    answer: "A selector that targets HTML elements with a specific class name.",
  },
  {
    id: 15,
    category: "CSS",
    question: "What is a CSS media query?",
    answer:
      "A CSS rule that applies styles based on screen size or device conditions.",
  },
  {
    id: 16,
    category: "CSS",
    question: "What does position: absolute do?",
    answer:
      "It positions an element relative to its nearest positioned ancestor.",
  },
  {
    id: 17,
    category: "Geography",
    question: "What is the largest ocean on Earth?",
    answer: "The Pacific Ocean.",
  },
  {
    id: 18,
    category: "Geography",
    question: "What is the Equator?",
    answer:
      "An imaginary line that divides Earth into the Northern and Southern Hemispheres.",
  },
  {
    id: 19,
    category: "Geography",
    question: "On which continent is the Sahara Desert?",
    answer: "Africa.",
  },
  {
    id: 20,
    category: "History",
    question: "Who built the Great Wall of China?",
    answer:
      "Different Chinese dynasties built and expanded it over many centuries.",
  },
  {
    id: 21,
    category: "JavaScript",
    question: "What does the map() method do?",
    answer: "It creates a new array by applying a function to every element.",
  },
  {
    id: 22,
    category: "JavaScript",
    question: "What does addEventListener() do?",
    answer: "It attaches an event handler to an element.",
  },
  {
    id: 23,
    category: "JavaScript",
    question: "What is a Promise in JavaScript?",
    answer:
      "An object representing the eventual completion or failure of an asynchronous operation.",
  },
  {
    id: 24,
    category: "JavaScript",
    question: "What is an arrow function?",
    answer: "A shorter syntax for writing functions using the => operator.",
  },
  {
    id: 25,
    category: "JavaScript",
    question: "What does JSON.stringify() do?",
    answer: "It converts a JavaScript value into a JSON string.",
  },
  {
    id: 26,
    category: "JavaScript",
    question: "What is localStorage?",
    answer:
      "Browser storage that keeps key-value data after the page is closed.",
  },
  {
    id: 27,
    category: "JavaScript",
    question: "What is event bubbling?",
    answer:
      "The process where an event moves from its target element up through its ancestors.",
  },
  {
    id: 28,
    category: "JavaScript",
    question: "What is destructuring in JavaScript?",
    answer:
      "A syntax that extracts values from arrays or properties from objects.",
  },
  {
    id: 29,
    category: "JavaScript",
    question: "What is the difference between null and undefined?",
    answer:
      "null represents an intentional absence of value; undefined means a value has not been assigned.",
  },
  {
    id: 30,
    category: "JavaScript",
    question: "What does the reduce() method do?",
    answer: "It combines array elements into a single accumulated value.",
  },
  {
    id: 31,
    category: "Art",
    question: "What is the main purpose of visual art?",
    answer: "To express ideas, emotions and creativity through visual forms.",
  },
  {
    id: 32,
    category: "Science",
    question: "What is photosynthesis?",
    answer:
      "The process by which plants use sunlight to make food from water and carbon dioxide.",
  },
  {
    id: 33,
    category: "Science",
    question: "What is the chemical formula of water?",
    answer: "H₂O.",
  },
  {
    id: 34,
    category: "Science",
    question: "What is the nucleus of an atom?",
    answer: "The central part of an atom, containing protons and neutrons.",
  },
  {
    id: 35,
    category: "Programming Concepts",
    question: "What is an algorithm?",
    answer: "A sequence of steps used to solve a problem or complete a task.",
  },
  {
    id: 36,
    category: "Web Development",
    question: "What is responsive web design?",
    answer:
      "A design approach that makes websites adapt to different screen sizes.",
  },
  {
    id: 37,
    category: "Web Development",
    question: "What is front-end development?",
    answer:
      "The development of the parts of a website that users see and interact with.",
  },
  {
    id: 38,
    category: "Web Development",
    question: "What is back-end development?",
    answer:
      "The development of server-side logic, databases and application functionality.",
  },
  {
    id: 39,
    category: "Web Development",
    question: "What is an API?",
    answer:
      "A way for different software applications to communicate with each other.",
  },
  {
    id: 40,
    category: "Web Development",
    question: "What is HTTP?",
    answer:
      "A protocol used for communication between web browsers and servers.",
  },
];

const masteredIds = [5, 8, 11, 16, 20, 23, 27, 30, 33, 37, 40];
const notStartedIds = [1, 3, 4, 7, 9, 12, 14, 18];

export const initialCards = rawCards.map((card) => {
  const status = masteredIds.includes(card.id)
    ? "mastered"
    : notStartedIds.includes(card.id)
    ? "notStarted"
    : "inProgress";

  const progress = status === "mastered" ? 5 : status === "inProgress" ? 2 : 0;

  return { ...card, status, progress };
});
