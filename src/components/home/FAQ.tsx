
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    question: "How accurate is Legal Lens document verification?",
    answer: "Legal Lens achieves 99.8% accuracy using advanced AI algorithms and machine learning models trained on millions of documents. Our system continuously improves through regular updates and feedback loops."
  },
  {
    question: "Which document types are supported?",
    answer: "We support 50+ document types including Aadhaar cards, PAN cards, passports, driving licenses, voter IDs, and various international identity documents. New document types are added regularly based on user needs."
  },
  {
    question: "How secure is my data?",
    answer: "Your data is protected with AES-256 encryption and zero-knowledge architecture. We never store your documents permanently and all data is processed in secure, isolated environments. We're SOC2 and ISO 27001 certified."
  },
  {
    question: "How fast is the verification process?",
    answer: "Most documents are verified in under 10 seconds. Complex documents or batch processing may take slightly longer, but our average processing time is among the fastest in the industry."
  },
  {
    question: "Do you offer API integration?",
    answer: "Yes, we provide comprehensive REST APIs with detailed documentation, SDKs for popular programming languages, and webhook support for real-time notifications. Integration typically takes less than a day."
  },
  {
    question: "What compliance standards do you meet?",
    answer: "Legal Lens is compliant with GDPR, SOC2 Type II, ISO 27001, and various regional data protection regulations. We undergo regular security audits and penetration testing."
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, we offer a 14-day free trial with 100 document verifications included. No credit card required to start, and you can upgrade anytime during or after the trial period."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer 24/7 technical support via chat, email, and phone. Enterprise customers get dedicated account managers and priority support with guaranteed response times."
  }
];

const FAQ = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-1 text-legal-600 bg-legal-100/50">
            ❓ FAQ
          </Badge>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get answers to common questions about Legal Lens document verification
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 rounded-lg px-6 hover:border-legal-300 transition-colors duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-legal-600 transition-colors duration-300">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '800ms' }}>
          <p className="text-gray-600 mb-4">
            Have more questions? Our team is here to help.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center text-legal-600 font-semibold hover:text-legal-700 transition-colors duration-300"
          >
            Contact Support →
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
