import { useState } from "react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
      {/* Question */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left text-lg font-medium text-gray-700 hover:bg-blue-300 transition border-b border-gray-600"
      >
        {question}
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-96 p-4" : "max-h-0 p-0"
        } bg-white text-gray-700`}
      >
        {answer}
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    // The change is in the line below
    <div className="w-[70%] mx-auto mt-10 bg-white rounded-lg shadow-lg">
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
      <FAQItem
        question="Do I need the internet to use the app?"
        answer="You can use many features offline, like accessing your digital health records. Video consultations require internet, but we optimize for low-bandwidth connections."
      />
      <FAQItem
        question="How do I know which doctors are available?"
        answer="The app shows real-time doctor availability and their specialties. You can book appointments directly within the app."
      />
      <FAQItem
        question="Are the consultations free or paid?"
        answer="Basic consultations are free, and some specialist consultations may have a small fee. The app clearly displays any charges before you confirm."
      />
      <FAQItem
        question="Can the app help me get medicines?"
        answer="Yes, you can check the availability of medicines at nearby pharmacies and place orders if needed."
      />
      <FAQItem
        question="Will my health records be safe?"
        answer="Absolutely. All your health records are stored securely and can be accessed offline. Only you and your authorized doctors can view them."
      />
      <FAQItem
        question="What if I don’t understand English?"
        answer="The app supports multiple languages, including Punjabi and Hindi, to make it easy for everyone to use."
      />
      <FAQItem
        question="Can I use the app if I am not tech-savvy?"
        answer="Yes! The app is designed to be simple and user-friendly, with clear instructions and voice guidance for easier navigation."
      />
      <FAQItem
        question="How quickly can I get a consultation?"
        answer="Depending on doctor availability, you can get a consultation the same day, and emergency cases are prioritized."
      />
      <FAQItem
        question="Does the app work on basic smartphones?"
        answer="Yes! We optimized the app to work smoothly on both smartphones and feature phones with Android support."
      />
      <FAQItem
        question="Can my family members access my health records?"
        answer="Only with your permission. You can grant access to family members or caregivers safely through the app."
      />
    </div>
  );
}