import { useContext, useState } from "react"
import { ChatContext } from "../../store/ChatContext.jsx"
import useHttp from "../../hooks/useHttp.js";
const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
}
const BaseURL = "http://localhost:8080";

export default function Chat() {
    const [classShow, setClassShow] = useState(false)
    const { question, questionPush } = useContext(ChatContext)
    const [input, setInput] = useState("");
    const { responseData: chatResponse, error, loading, sendRequest, success } = useHttp(`${BaseURL}/chats`, requestConfig);


    function handleChat() {
        setClassShow((classShow) => (!classShow))
    }
    const sendMessage = async () => {
        if (!input.trim()) return
        // const newMessages = [...messages, { sender: "user", text: input }];

        const newMessage = [{ sender: "user", text: input }]
        setInput("");
        await sendRequest(newMessage);
        questionPush({
            question: "dumy",
            answer: "pizza"
        })
    }
    return (
        <div className="chat-container" onClick={handleChat}>
            <div className="chat-wrapper">
                <div className="header">
                    Chat
                </div>
                <div className={`chat-body ${classShow ? "show" : "hide"}`}>
                    <div className="question-set">
                        {
                            question.map((item, index) => {
                                return (
                                    <div className="each-chat" key={index}>
                                        <div className="question">{index + 1} - {item.question}</div>
                                        <div className="answer">{item.answer}</div>

                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className="question-box">
                        <input type="text"
                            value={input}
                            onChange={(event) => {
                                event.stopPropagation();
                                setInput(event.target.value)
                            }}
                            onClick={(e) => e.stopPropagation()} // extra safety
                            onKeyDown={
                                (event) => {
                                    if (event.key === "Enter" && !event.shiftKey) {
                                        event.stopPropagation();
                                        sendMessage()

                                    }

                                }}
                        />
                    </div>

                </div>
            </div>
        </div >
    )
}