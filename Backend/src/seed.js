const { AppDataSource } = require('./config/data-source.js');
const { Question } = require('./entities/Question.js');

const seedDatabase = async () => {
    try {
        await AppDataSource.initialize();
        console.log("Data Source initialized for seeding...");

        const questionRepository = AppDataSource.getRepository(Question);

        await questionRepository.clear();
        console.log("Existing questions cleared.");

        const sampleQuestions = [
            {
                text: "When were React Hooks introduced?",
                option1: "16.0",
                option2: "16.8",
                option3: "17.0",
                option4: "18.0",
                correctOption: 2,
                explanation: "React Hooks (useState, useEffect etc.) were introduced in version 16.8."
            },
            {
                text: "How are props passed in React?",
                option1: "Parent to Child",
                option2: "Child to Parent",
                option3: "Sibling to Sibling",
                option4: "None of the above",
                correctOption: 1,
                explanation: "In React, data flows unidirectionally from Parent to Child."
            },
            {
                text: "What is the primary purpose of the Virtual DOM?",
                option1: "Direct DOM manipulation",
                option2: "Performance optimization",
                option3: "Database connectivity",
                option4: "Server-side rendering",
                correctOption: 2,
                explanation: "The Virtual DOM improves performance by minimizing direct manipulation of the actual DOM."
            },
            {
                text: "Why is the 'Key' prop used in React lists?",
                option1: "For styling purposes",
                option2: "To update the state",
                option3: "To uniquely identify list items",
                option4: "To delete components",
                correctOption: 3,
                explanation: "Keys help React identify which items have changed, been added, or removed."
            },
            {
                text: "What does JSX stand for?",
                option1: "JavaScript XML",
                option2: "Java Syntax Extension",
                option3: "JSON XML",
                option4: "JavaScript Extension",
                correctOption: 1,
                explanation: "JSX stands for JavaScript XML, allowing you to write HTML-like code within JavaScript."
            },
            {
                text: "What is the main difference between State and Props?",
                option1: "They are the same",
                option2: "Props are mutable, State is immutable",
                option3: "State is internal, Props are external",
                option4: "Props are only used in functional components",
                correctOption: 3,
                explanation: "State is internal data managed within a component, while Props are passed from a parent."
            },
            {
                text: "When is the useEffect hook typically used?",
                option1: "Before rendering",
                option2: "To handle side effects",
                option3: "To declare variables",
                option4: "Only for API calls",
                correctOption: 2,
                explanation: "useEffect is used for side effects like data fetching, subscriptions, or manual DOM changes."
            },
            {
                text: "When does a React component re-render?",
                option1: "Only when props change",
                option2: "Only when state changes",
                option3: "When state or props change",
                option4: "It re-renders constantly",
                correctOption: 3,
                explanation: "React automatically re-renders a component whenever its state or props are updated."
            }
        ];

        await questionRepository.save(sampleQuestions);
        console.log("Seeding complete.");
        process.exit(0);
    } catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
};

seedDatabase();
