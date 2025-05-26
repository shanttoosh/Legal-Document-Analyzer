
import React from "react";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const PricingPlans: React.FC = () => {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "/month",
      description: "Perfect for trying out our service.",
      features: [
        "Up to 5 document verifications/month",
        "Basic verification features",
        "Email support",
        "Basic result reports",
        "Mobile app access"
      ],
      cta: "Get Started Free",
      highlighted: false,
    },
    {
      name: "Basic",
      price: "₹199",
      period: "/month",
      description: "Perfect for individuals and small businesses.",
      features: [
        "Up to 50 document verifications/month",
        "Standard verification features",
        "Priority email support",
        "Detailed result reports",
        "Mobile app access",
        "Document history"
      ],
      cta: "Start Basic Plan",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "₹499",
      period: "/month",
      description: "Ideal for growing businesses and professionals.",
      features: [
        "Up to 200 document verifications/month",
        "Advanced verification features",
        "Priority email & chat support",
        "Detailed verification reports",
        "API access",
        "Document history & management",
        "Bulk processing"
      ],
      cta: "Start Pro Plan",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with custom requirements.",
      features: [
        "Unlimited document verifications",
        "Bulk verification capabilities",
        "Dedicated account manager",
        "24/7 premium support",
        "White-label solution option",
        "Custom integration options",
        "Detailed analytics & reporting",
        "SLA guarantees"
      ],
      cta: "Contact Sales",
      highlighted: false,
    }
  ];

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Choose the plan that's right for you or your organization
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-x-8">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative p-8 bg-white rounded-2xl shadow-sm flex flex-col
                ${plan.highlighted ? 'ring-2 ring-legal-600 border border-legal-600' : 'border border-gray-200'}`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="inline-flex rounded-full bg-legal-600 px-4 py-1 text-sm font-semibold tracking-wider uppercase text-white">
                    Most Popular
                  </div>
                </div>
              )}
              {plan.name === "Free" && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="inline-flex rounded-full bg-green-600 px-4 py-1 text-sm font-semibold tracking-wider uppercase text-white">
                    Start Here
                  </div>
                </div>
              )}
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-xl font-semibold text-gray-500">{plan.period}</span>
                </div>
                <p className="mt-6 text-gray-500">{plan.description}</p>

                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex">
                      <Check className="h-6 w-6 flex-shrink-0 text-green-500" />
                      <span className="ml-3 text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to={plan.name === "Enterprise" ? "/contact" : plan.name === "Free" ? "/verify" : "/signup"}
                  className={`block w-full py-3 px-6 rounded-md shadow text-center text-sm font-medium transition-all duration-300
                    ${plan.highlighted
                      ? 'bg-legal-600 text-white hover:bg-legal-700 hover:shadow-lg'
                      : plan.name === "Free"
                      ? 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg'
                      : 'bg-gray-50 text-legal-700 hover:bg-gray-100'
                    }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-legal-50 rounded-lg py-10 px-6 md:py-16 md:px-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              <span className="block">Need a custom solution?</span>
              <span className="block text-legal-600">Talk to our sales team today.</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              We can create a tailored verification solution that meets your organization's specific requirements.
            </p>
          </div>
          <div className="mt-8 lg:mt-0 lg:ml-8">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-legal-600 hover:bg-legal-700 transition-colors duration-300"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;
