
import React from "react";

const AboutContent = () => {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              About Legal Lens
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Legal Lens was founded with a mission to make document verification simple, secure, and accessible to everyone. 
              In a world where document fraud is increasingly sophisticated, we provide cutting-edge technology to help
              individuals and organizations verify the authenticity of important documents.
            </p>
            <div className="mt-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-legal-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Our Mission</h3>
                  <p className="mt-2 text-base text-gray-500">
                    To create a world where document authenticity can be verified instantly, helping to prevent fraud and protect individuals and organizations.
                  </p>
                </div>
              </div>
              <div className="flex mt-10">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-legal-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Our Vision</h3>
                  <p className="mt-2 text-base text-gray-500">
                    To be the global leader in document verification technology, setting the standard for security, accuracy, and user experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0">
            <div className="pl-4 -ml-4 relative lg:h-full">
              <img
                className="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1567&q=80"
                alt="Customer support team"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-extrabold text-gray-900">
            How It Works
          </h3>
          <div className="mt-6 border-t border-gray-200 pt-10">
            <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <div>
                <dt>
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-legal-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Upload</p>
                </dt>
                <dd className="mt-2 text-base text-gray-500">
                  Simply upload the document you want to verify. We support various document types including Aadhaar cards, passports, driver's licenses, and more.
                </dd>
              </div>
              
              <div>
                <dt>
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-legal-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Verify</p>
                </dt>
                <dd className="mt-2 text-base text-gray-500">
                  Our advanced AI system analyzes the document for authenticity, checking security features, consistency, and more to determine if the document is valid.
                </dd>
              </div>
              
              <div>
                <dt>
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-legal-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="mt-5 text-lg leading-6 font-medium text-gray-900">Results</p>
                </dt>
                <dd className="mt-2 text-base text-gray-500">
                  Receive a detailed verification report instantly. For valid documents, you can download a verification certificate for your records.
                </dd>
              </div>
            </dl>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-extrabold text-gray-900">
            Our Team
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-legal-200 flex items-center justify-center text-legal-600 font-bold">
                  AJ
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-900">Arun Joshi</h4>
                  <p className="text-sm text-legal-600">CEO & Founder</p>
                </div>
              </div>
              <p className="mt-4 text-gray-500">
                With over 15 years of experience in cybersecurity, Arun founded Legal Lens to tackle the growing problem of document fraud.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-legal-200 flex items-center justify-center text-legal-600 font-bold">
                  SM
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-900">Sanya Mehta</h4>
                  <p className="text-sm text-legal-600">CTO</p>
                </div>
              </div>
              <p className="mt-4 text-gray-500">
                Sanya leads our technical team, bringing expertise in AI and machine learning to develop our cutting-edge verification algorithms.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-legal-200 flex items-center justify-center text-legal-600 font-bold">
                  RK
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-900">Raj Kumar</h4>
                  <p className="text-sm text-legal-600">Head of Security</p>
                </div>
              </div>
              <p className="mt-4 text-gray-500">
                With a background in government security, Raj ensures our platform meets the highest standards of data protection and privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
