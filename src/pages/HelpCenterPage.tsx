
import React from "react";
import Layout from "../components/layout/Layout";
import { help-circle, mail } from "lucide-react";

const HelpCenterPage: React.FC = () => {
  const faqs = [
    {
      question: "How do I verify a document?",
      answer: "Simply upload your document using our verification tool. Our AI will analyze it and provide instant results on authenticity and validity."
    },
    {
      question: "What types of documents are supported?",
      answer: "We currently support Aadhaar cards, PAN cards, and Driving Licenses. More document types are coming soon."
    },
    {
      question: "How accurate is the verification?",
      answer: "Our AI-powered OCR technology provides over 99% accuracy in document verification and fraud detection."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we use enterprise-grade security measures including encryption and secure data handling practices to protect your information."
    },
    {
      question: "How long does verification take?",
      answer: "Most documents are verified within seconds. Complex documents may take up to a minute for thorough analysis."
    },
    {
      question: "Can I verify documents in bulk?",
      answer: "Yes, our enterprise plans support batch processing for multiple documents at once."
    }
  ];

  return (
    <Layout>
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Help Center
            </h1>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Find answers to common questions about Legal Lens
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 bg-legal-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-medium text-gray-900 mb-4">
              Still need help?
            </h3>
            <p className="text-gray-600 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-legal-600 hover:bg-legal-700"
              >
                <mail className="h-5 w-5 mr-2" />
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HelpCenterPage;
