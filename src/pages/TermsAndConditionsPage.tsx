import React from 'react';
import { ShoppingCart, CreditCard, Truck, RefreshCw, XCircle, CheckCircle, Gavel, FileText, Landmark, Users } from 'lucide-react';

const TermsAndConditionsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms and Conditions</h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Please read these terms and conditions carefully before placing an order with Ramesh Fireworks.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <p className="mb-8 text-gray-700 leading-relaxed">
            Welcome to Ramesh Fireworks. These Terms and Conditions outline the rules and regulations for the use of Ramesh Fireworks' website and services. By accessing this website and placing an order, we assume you accept these terms and conditions in full. Do not continue to use Ramesh Fireworks' website if you do not accept all of the terms and conditions stated on this page.
          </p>

          {/* Procedures for Placing Orders */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <ShoppingCart className="h-6 w-6 text-orange-600 mr-3" /> Procedures for Placing Orders
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Minimum Order Quantities:</strong> All orders are subject to minimum order quantities as specified on our product pages or as communicated by our sales team. For wholesale inquiries, please contact us directly for specific bulk order requirements.
              </p>
              <p>
                <strong>Accepted Methods of Placing Orders:</strong> Orders can be placed through our secure online store, via email to <a href="mailto:sales@Rameshfireworks.com" className="text-blue-600 hover:underline">sales@Rameshfireworks.com</a>, or by phone at <a href="tel:+918778275569" className="text-blue-600 hover:underline">+91 87782 75569</a> during business hours. We recommend online ordering for faster processing.
              </p>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <CreditCard className="h-6 w-6 text-orange-600 mr-3" /> Payment Terms
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Accepted Forms of Payment:</strong> We accept major credit cards (Visa, MasterCard, RuPay), bank transfers, and select UPI payments. All payments must be made in Indian Rupees (INR).
              </p>
              <p>
                <strong>Payment Terms:</strong> For most orders, full advance payment is required at the time of order placement. For approved wholesale accounts, specific net payment terms (e.g., net 30 days) may be arranged after a credit check and formal agreement. Orders will not be processed until payment is confirmed.
              </p>
            </div>
          </div>

          {/* Shipping and Delivery */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Truck className="h-6 w-6 text-orange-600 mr-3" /> Shipping and Delivery
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Shipping Options and Associated Costs:</strong> We offer various shipping options, including standard and expedited delivery, through our trusted logistics partners across India. Shipping costs are calculated at checkout based on the order weight, dimensions, and delivery location.
              </p>
              <p>
                <strong>Estimated Delivery Times:</strong> Estimated delivery times vary depending on your location and the chosen shipping method. Typically, deliveries take 5-7 business days for standard shipping. Festival seasons may experience longer delivery times.
              </p>
              <p>
                <strong>Conditions for Free or Discounted Shipping:</strong> Free or discounted shipping may be offered on promotional orders or orders exceeding a certain value. Any such offers will be clearly stated on our website or during the checkout process.
              </p>
            </div>
          </div>

          {/* Returns and Exchanges */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <RefreshCw className="h-6 w-6 text-orange-600 mr-3" /> Returns and Exchanges
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Conditions for Returns and Exchanges:</strong> Due to the nature of fireworks products and safety regulations, we generally do not accept returns or exchanges for correctly delivered, non-defective items.
              </p>
              <p>
                <strong>Procedures for Damaged or Defective Products:</strong> In the rare event that you receive damaged or defective products, please contact us immediately within 24 hours of delivery. Provide clear photographic evidence of the damage. We will assess the issue and, if validated, arrange for a replacement or store credit.
              </p>
            </div>
          </div>

          {/* Cancellation Policies */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <XCircle className="h-6 w-6 text-orange-600 mr-3" /> Cancellation Policies
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Terms for Order Cancellation:</strong> Orders can be cancelled within 2 hours of placement, provided they have not yet been dispatched. A cancellation request must be sent via email to <a href="mailto:sales@Rameshfireworks.com" className="text-blue-600 hover:underline">sales@Rameshfireworks.com</a>.
              </p>
              <p>
                <strong>Associated Fees:</strong> A processing fee of 5% of the total order value may be applied to cancellations. If the order has already been dispatched, cancellation is generally not possible.
              </p>
            </div>
          </div>

          {/* Product Quality and Specifications */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <CheckCircle className="h-6 w-6 text-orange-600 mr-3" /> Product Quality and Specifications
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Specifications of Fireworks Products:</strong> All fireworks products are manufactured in compliance with Indian government regulations and standards. Detailed specifications, including size, type, and effects, are provided on individual product pages. Images are for illustrative purposes and actual product appearance may vary slightly.
              </p>
              <p>
                <strong>Quality Assurance Measures:</strong> Ramesh Fireworks adheres to stringent quality control measures at every stage of production, from raw material sourcing to final packaging. Our products undergo rigorous testing to ensure safety, performance, and reliability.
              </p>
            </div>
          </div>

          {/* Compliance and Legal Requirements */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Gavel className="h-6 w-6 text-orange-600 mr-3" /> Compliance and Legal Requirements
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Compliance with Laws and Regulations:</strong> We strictly comply with all local, state, and national laws and regulations related to the manufacture, sale, storage, and transportation of fireworks in India. By placing an order, you confirm that you are of legal age and jurisdictionally permitted to purchase and possess fireworks.
              </p>
              <p>
                <strong>Safety Guidelines and Instructions:</strong> All products come with detailed safety guidelines and instructions. It is the buyer's sole responsibility to read, understand, and strictly adhere to these instructions for safe handling, lighting, and disposal of fireworks. Ramesh Fireworks is not responsible for misuse or accidents resulting from improper handling.
              </p>
            </div>
          </div>

          {/* Liability and Indemnification */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <FileText className="h-6 w-6 text-orange-600 mr-3" /> Liability and Indemnification
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Disclaimer of Liability:</strong> Ramesh Fireworks shall not be held liable for any direct, indirect, incidental, special, or consequential damages or injuries, including but not limited to, property damage, personal injury, or death arising from the use or misuse of our products.
              </p>
              <p>
                <strong>Indemnification Clauses:</strong> By purchasing our products, the customer agrees to indemnify, defend, and hold harmless Ramesh Fireworks, its owners, employees, and affiliates from and against any and all claims, damages, losses, costs, and expenses (including legal fees) arising from or related to the use or handling of our products.
              </p>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Landmark className="h-6 w-6 text-orange-600 mr-3" /> Dispute Resolution
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Procedures for Resolving Disputes:</strong> Any dispute arising out of or in connection with these terms and conditions, or your purchase from Ramesh Fireworks, shall first be attempted to be resolved through good faith negotiation. If a resolution cannot be reached, disputes shall be subject to the exclusive jurisdiction of the courts in Valangaiman, Tamil Nadu, India.
              </p>
            </div>
          </div>

          {/* Confidentiality */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Users className="h-6 w-6 text-orange-600 mr-3" /> Confidentiality
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Confidentiality clauses regarding business and trade secrets will be governed by separate non-disclosure agreements where applicable. General customer information is handled as per our Privacy Policy (a separate document outlining data handling practices).
              </p>
            </div>
          </div>

          <p className="mt-12 text-center text-gray-700 italic">
            <strong>Important:</strong> Please carefully review and understand all terms and conditions before entering into any agreement or placing an order. If you have specific questions about Ramesh Fireworks’ terms and conditions, we recommend reaching out directly to our company via our contact page for clarification. Your celebrations deserve the best, and so does your understanding of our policies!
          </p>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditionsPage;