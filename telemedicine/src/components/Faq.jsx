import { useState } from "react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-600">
      {/* Question */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left text-lg font-medium text-gray-700 hover:bg-blue-300 transition"
      >
        {question}
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-40 p-4" : "max-h-0 p-0"
        } bg-white text-gray-700`}
      >
        {answer}
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <div className="w-full mx-auto mt-10 bg-white rounded-lg shadow-lg">
      <FAQItem
        question="What is Telemedicine?"
        answer="Telemedicine allows you to consult doctors online via video, audio, or chat from anywhere."
      />
      <FAQItem
        question="Is it secure?"
        answer="Yes, all consultations are encrypted and your data is kept private."
      />
      <FAQItem
        question="Can I use it 24/7?"
        answer="Absolutely! Our doctors are available round the clock to serve you."
      />
    </div>
  );
}
