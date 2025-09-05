import { createContext, useReducer } from "react";

const questionSet = [
    {
        question: "what do you want to order?",
        answer: "pizza",
    },
];

const ChatContext = createContext({
    question: [],
    questionPush: () => { },
});

function chatReducer(state, action) {
    switch (action.type) {
        case "PUSH_QUESTION":
            return {
                ...state,
                question: [...state.question, action.question],
            };
        default:
            return state; // ✅ return current state for unknown actions
    }
}

function ChatContextProvider({ children }) {
    const [state, dispatch] = useReducer(chatReducer, {
        question: questionSet,
    });

    function questionPush(question) {
        dispatch({
            type: "PUSH_QUESTION",
            question,
        });
    }

    const ctx = {
        question: state.question, // ✅ use state
        questionPush,
    };

    return (
        <ChatContext.Provider value={ctx}>
            {children}
        </ChatContext.Provider>
    );
}

export { ChatContext, ChatContextProvider };
