import { useState } from "react";
import {
    SparklesIcon,
    ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

import api from "../utils/api";

function Chatbot() {
    const [message, setMessage] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const askBot = async (e) => {
        e.preventDefault();

        if (!message) {
            alert("Please type your question");
            return;
        }

        setLoading(true);

        const res = await api.post("/chatBot/recommend", {
            message,
        });

        setReply(res.data.reply);
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#0F172A] text-white">

            {/* Hero */}
            <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/10 px-4 py-2 text-[#FF6B35]">
                    <SparklesIcon className="h-5 w-5" />
                    AI Powered Food Assistant
                </div>

                <h1 className="mt-6 text-5xl font-bold">
                    Ask <span className="text-[#FF6B35]">Asvigo AI</span>
                </h1>

                <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                    Tell us what you're craving and get personalized food
                    recommendations instantly.
                </p>
            </section>

            {/* Chat Section */}
            <section className="max-w-4xl mx-auto px-6 pb-20">

                <div
                    className="
            rounded-3xl
            border border-slate-700
            bg-slate-800
            p-6
            shadow-xl
          "
                >
                    <form onSubmit={askBot}>
                        <label className="mb-3 block text-lg font-semibold">
                            What would you like to eat today?
                        </label>

                        <textarea
                            placeholder="Example: I want something spicy and cheesy..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={5}
                            className="
                w-full
                rounded-2xl
                border border-slate-700
                bg-slate-900
                p-4
                text-white
                placeholder:text-slate-500
                focus:border-[#FF6B35]
                focus:outline-none
              "
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="
                mt-5
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-2xl
                bg-[#FF6B35]
                py-3
                font-semibold
                text-white
                transition

                hover:bg-orange-600
                disabled:cursor-not-allowed
                disabled:opacity-70
              "
                        >
                            <SparklesIcon className="h-5 w-5" />

                            {loading ? "Thinking..." : "Ask Chatbot"}
                        </button>
                    </form>

                    {/* Reply Section */}
                    {reply && (
                        <div
                            className="
                mt-8
                rounded-2xl
                border border-[#FF6B35]/20
                bg-[#FF6B35]/5
                p-6
              "
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-[#FF6B35]
                  "
                                >
                                    <ChatBubbleLeftRightIcon className="h-5 w-5 text-white" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-[#FF6B35]">
                                        Asvigo AI Recommendation
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        Personalized food suggestion
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-xl bg-slate-900 p-4">
                                <p className="leading-7 text-slate-200 whitespace-pre-line">
                                    {reply}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Suggestion Chips */}
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    {[
                        "I want pizza",
                        "Suggest veg food",
                        "Spicy food",
                        "Budget under ₹200",
                        "Healthy meal",
                        "Desserts",
                    ].map((item) => (
                        <button
                            key={item}
                            onClick={() => setMessage(item)}
                            className="
                rounded-full
                border border-slate-700
                bg-slate-800
                px-4
                py-2
                text-sm
                text-slate-300
                transition

                hover:border-[#FF6B35]
                hover:text-[#FF6B35]
              "
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Chatbot;


// import { useState } from "react";

// import api from "../utils/api";

// function Chatbot() {
//     const [message, setMessage] = useState("");
//     const [reply, setReply] = useState("");
//     const [loading, setLoading] = useState(false);

//     const askBot = async (e) => {
//         e.preventDefault();

//         if (!message) {
//             alert("Please type your question");
//             return;
//         }

//         setLoading(true);

//         const res = await api.post(
//             "/chatBot/recommend",
//             {
//                 message
//             }
//         );

//         setReply(res.data.reply);
//         setLoading(false);
//     };

//     return (
//         <div className="min-h-screen bg-gray-100 py-10 px-4">
//             <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
//                 <h2 className="text-3xl font-bold text-blue-700 text-center mb-5">
//                     Food Recommendation Chatbot
//                 </h2>

//                 <form onSubmit={askBot} className="space-y-4">
//                     <textarea
//                         placeholder="Example: I want to eat pizza"
//                         value={message}
//                         onChange={(e) => setMessage(e.target.value)}
//                         className="w-full border p-3 rounded"
//                     />

//                     <button className="w-full bg-blue-700 text-white py-2 rounded">
//                         {loading ? "Thinking..." : "Ask Chatbot"}
//                     </button>
//                 </form>

//                 {reply && (
//                     <div className="mt-5 bg-gray-100 p-4 rounded">
//                         <h3 className="font-bold text-green-700 mb-2">Bot Reply:</h3>
//                         <p>{reply}</p>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Chatbot;