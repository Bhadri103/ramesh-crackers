import React, { useState } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  MessageCircle,
  Share2,
  Download,
  FileText,
  Loader2,
  ArrowLeft,
  Trash2,
  User,
  Mail,
  Phone,
  CheckCircle,
  XCircle, // For close button in message box
} from "lucide-react";
import logo from "../images/logo.png"; // Adjust path as necessary
import { useCart } from "../context/CartContext";
import html2pdf from "html2pdf.js"; // Import html2pdf.js
import { div } from "framer-motion/client";

import banner from "../images/banner3.jpg";
// Define User interface if it's used (optional, depends on your User type)
interface User {
  // Define properties of User if needed, e.g.,
  // name: string;
  // email: string;
  // phone: string;
}

interface CartPageProps {
  user?: User;
}

const CartPage: React.FC<CartPageProps> = ({ user }) => {
  // Use the useCart hook to get cart state and functions
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    clearCart,
  } = useCart();

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [customerFormValid, setCustomerFormValid] = useState(false);

  // State for custom message box
  const [showMessageBox, setShowMessageBox] = useState(false);
  const [messageBoxTitle, setMessageBoxTitle] = useState("");
  const [messageBoxContent, setMessageBoxContent] = useState("");
  const [messageBoxConfirmAction, setMessageBoxConfirmAction] = useState<
    (() => void) | null
  >(null);

  // Admin WhatsApp number (configure this)
  const ADMIN_WHATSAPP = "918778275569";

  // Company details for PDF
  const companyDetails = {
    name: "Ramesh Fireworks",
    address:
      "23A, 47, N Agraharam, Valangaiman, Adhichamangalam, Tamil Nadu 612804",
    phone: "+91 8778275569",
    email: "info@Rameshfireworks.com",
    website: "[www.Rameshfireworks.com](https://www.Rameshfireworks.com)",
    logo: logo,
  };

  // calculateTotals now uses getTotalPrice from context
  const calculateTotals = () => {
    const subtotal = getTotalPrice(); // Use context's getTotalPrice
    const shipping = 200;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  };

  const isMinimumOrderMet = () => {
    const { subtotal } = calculateTotals();
    return subtotal >= 3000;
  };

  const handleCustomerDetailsChange = (
    field: keyof typeof customerDetails,
    value: string
  ) => {
    const updatedDetails = { ...customerDetails, [field]: value };
    setCustomerDetails(updatedDetails);

    // Validate form
    const isValid =
      updatedDetails.name.trim() !== "" &&
      updatedDetails.email.trim() !== "" &&
      updatedDetails.phone.trim() !== "";
    setCustomerFormValid(isValid);
  };

  const submitCustomerForm = () => {
    if (customerFormValid) {
      setShowCustomerForm(false);
    }
  };

  const resetCustomerDetails = () => {
    setCustomerDetails({ name: "", email: "", phone: "" });
    setCustomerFormValid(false);
    setShowCustomerForm(true);
  };

  const formatWhatsAppMessage = () => {
    const orderDetails = cartItems
      .map(
        (item, index) =>
          `${index + 1}. *${item.name}*\n   Qty: ${item.quantity}\n   Price: ₹${
            item.price
          }\n   Subtotal: ₹${(item.price * item.quantity).toFixed(2)}`
      )
      .join("\n\n");

    const customerInfo = customerDetails.name
      ? `👤 *Customer Details:*\nName: ${customerDetails.name}\nEmail: ${customerDetails.email}\nPhone: ${customerDetails.phone}\n\n`
      : "";

    const { total } = calculateTotals();

    return `🛒 *New Order Inquiry - Ramesh Fireworks*\n\n${customerInfo}📦 *Products:*\n${orderDetails}\n\n💰 *Total Amount: ₹${total.toFixed(
      2
    )}* \n📞 Please confirm availability and delivery details.\n\n🎆 Thank you for choosing Ramesh Fireworks!`;
  };

  // Custom Message Box functions
  const openMessageBox = (
    title: string,
    content: string,
    confirmAction: (() => void) | null = null
  ) => {
    setMessageBoxTitle(title);
    setMessageBoxContent(content);
    setMessageBoxConfirmAction(() => confirmAction); // Use a function to set the state
    setShowMessageBox(true);
  };

  const closeMessageBox = () => {
    setShowMessageBox(false);
    setMessageBoxTitle("");
    setMessageBoxContent("");
    setMessageBoxConfirmAction(null);
  };

  const handleMessageBoxConfirm = () => {
    if (messageBoxConfirmAction) {
      messageBoxConfirmAction();
    }
    closeMessageBox();
  };

  // Generate PDF content as HTML string
  const generatePDFContent = () => {
    const { subtotal, shipping, total } = calculateTotals();
    const date = new Date().toLocaleDateString("en-IN");

    return `
<!DOCTYPE html>
<html>
<head>
    <title>Ramesh Fireworks - Quotation</title>
    <meta charset="UTF-8">
    <style>
        @page {
            size: A4;
            margin: 0.5in;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            line-height: 1.4;
            color: #333;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            margin: 0 0 10px 0;
            color: #d63031;
            font-size: 24px;
        }
        .header p {
            margin: 5px 0;
            font-size: 12px;
        }
        .company-info {
            margin: 20px 0;
        }
        .company-info h2 {
            color: #2d3436;
            margin: 0 0 15px 0;
            font-size: 20px;
        }
        .customer-details {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }
        .quote-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 12px;
        }
        .quote-table th, .quote-table td {
            border: 1px solid #ddd;
            padding: 10px 8px;
            text-align: left;
        }
        .quote-table th {
            background-color: #74b9ff;
            color: white;
            font-weight: bold;
        }
        .quote-table tr:nth-child(even) {
            background-color: #f8f9fa;
        }
        .quote-table td:last-child,
        .quote-table th:last-child {
            text-align: right;
        }
        .totals {
            text-align: right;
            margin: 30px 0;
 
            padding: 20px;
            border-radius: 5px;
        }
        .totals p {
            margin: 8px 0;
            font-size: 14px;
        }
        .total-amount {
            font-size: 18px !important;
            color: #d63031 !important; 
            padding-top: 10px;
            margin-top: 10px;
        }
        .footer {
            margin-top: 40px;
            text-align: center;
            border-top: 1px solid #ccc;
            padding-top: 20px;
            font-size: 11px;
        }
        .terms {
            text-align: left;
            background: #fff3cd;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
        }
        .terms h4 {
            margin: 0 0 10px 0;
            color: #856404;
        }
        .terms ul {
            margin: 0;
            padding-left: 20px;
        }
        .terms li {
            margin: 5px 0;
        }
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="header">
    <div class="header-top">
        <img src="${companyDetails.logo}" alt="${
      companyDetails.name
    } Logo" class="company-logo" height="15px" />
    </div>
    <h1>${companyDetails.name}</h1>
    <p>${companyDetails.address}</p>
    <p>Phone: ${companyDetails.phone} | Email: ${companyDetails.email}</p>
    <p>Website: ${companyDetails.website}</p>
</div>

    <div class="customer-details">
        <h2>Customer Details</h2>
        <p><strong>Name:</strong> ${customerDetails.name}</p>
        <p><strong>Email:</strong> ${customerDetails.email}</p>
        <p><strong>Phone:</strong> ${customerDetails.phone}</p>
        <p><strong>Date:</strong> ${date}</p>
    </div>

    <table class="quote-table">
        <thead>
            <tr>
                <th style="width: 8%;">S.No</th>
                <th style="width: 45%;">Product Name</th>
                <th style="width: 12%;">Quantity</th>
                <th style="width: 17%;">Unit Price (₹)</th>
                <th style="width: 18%;">Total (₹)</th>
            </tr>
        </thead>
        <tbody>
            ${cartItems
              .map(
                (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td style="text-align: center;">${item.quantity}</td>
                    <td style="text-align: right;">₹${item.price.toFixed(
                      2
                    )}</td>
                    <td style="text-align: right;">₹${(
                      item.price * item.quantity
                    ).toFixed(2)}</td>
                </tr>
            `
              )
              .join("")}
        </tbody>
    </table>

    <div class="totals">
        <p><strong>Subtotal: ₹${subtotal.toFixed(2)}</strong></p>
        <p><strong>Package Charge : ₹${shipping.toFixed(2)}</strong></p>
        <p class="total-amount"><strong>Total Amount: ₹${total.toFixed(
          2
        )}</strong></p>
    </div>

     
</body>
</html>
        `;
  };

  // New function for direct PDF download using html2pdf.js
  const handleDownloadQuote = async () => {
    setIsGeneratingPDF(true);

    if (!customerFormValid) {
      setShowCustomerForm(true);
      setIsGeneratingPDF(false);
      return;
    }

    try {
      const htmlContent = generatePDFContent();

      // Create a temporary div to render the HTML for html2pdf
      const tempElement = document.createElement("div");
      tempElement.innerHTML = htmlContent;
      // Append to body temporarily, or render off-screen if you prefer
      document.body.appendChild(tempElement);

      const opt = {
        margin: 0.5,
        filename: `Ramesh_Fireworks_Quote_${Date.now()}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          logging: false,
          dpi: 192,
          letterRendering: true,
        },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      };

      await html2pdf().from(tempElement).set(opt).save();

      // Clean up the temporary element
      document.body.removeChild(tempElement);
    } catch (error) {
      console.error("Error generating or downloading PDF:", error);
      // openMessageBox("Error", "Error generating PDF. Please try again.")/;
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const sendPDFViaWhatsApp = async () => {
    if (!customerFormValid) {
      setShowCustomerForm(true);
      return;
    }

    // Trigger the PDF download first
    await handleDownloadQuote(); // This will now directly download the PDF

    const { total } = calculateTotals();
    const message = `🎆 *Ramesh Fireworks - Quotation*\n\nDear ${
      customerDetails.name
    },\n\nYour quotation has been generated and downloaded.\n\n📄 *Quote Summary:*\n• Total Items: ${
      cartItems.length
    }\n• Total Amount: ₹${total.toFixed(
      2
    )} \n• Valid for: 30 days\n\n📎 *To attach the PDF:*\n1. Locate the downloaded PDF file on your device.\n2. In WhatsApp, tap 📎 > Document > Select the saved PDF file.\n\n📞 For any queries, please contact us.\n\nThank you for choosing Ramesh Fireworks! 🎇`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;

    // Show user-friendly instructions via custom message box
    openMessageBox(
      "Share via WhatsApp",
      `Your PDF has been downloaded. Now, to share it on WhatsApp:\n\n` +
        `1. Locate the downloaded PDF file on your device (e.g., in your Downloads folder).\n` +
        `2. Click 'Proceed to WhatsApp' below.\n` +
        `3. In WhatsApp, tap the paperclip (📎) icon, then 'Document', and select the downloaded PDF file.\n\n` +
        `Ready to proceed to WhatsApp?`,
      () => window.open(whatsappURL, "_blank")
    );
  };

  const sendOrderToAdmin = () => {
    if (!customerFormValid) {
      setShowCustomerForm(true);
      return;
    }

    const message = formatWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  };

  const copyOrderDetails = async () => {
    if (!customerFormValid) {
      setShowCustomerForm(true);
      return;
    }

    const message = formatWhatsAppMessage();
    try {
      // Use document.execCommand('copy') for better compatibility in iframes
      const textArea = document.createElement("textarea");
      textArea.value = message;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);

      openMessageBox("Copied!", "Order details copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy: ", err);
      openMessageBox("Error", "Failed to copy to clipboard. Please try again.");
    }
  };

  const { subtotal, shipping, total } = calculateTotals();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 font-inter">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Add some fireworks to get started!
            </p>
            <button className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="top-100">
        <section
          className="relative h-[70vh] bg-gradient-to-r from-orange-600/80 to-orange-600/80 text-white flex items-center justify-center text-center"
          style={{
            backgroundImage: `url(${banner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 max-w-4xl px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
              Your Shopping Cart
            </h1>
            <p className="text-xl text-gray-100 drop-shadow-md">
              Review your selected items below, proceed to checkout when you’re ready.
            </p>
          </div>  
        </section>
      </div>
      <div className="min-h-screen bg-gray-50 p-2 sm:p-4 font-inter">
        <div className="max-w-7xl mx-auto">
          {/* Custom  Message Box Modal */}
          {showMessageBox && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 relative">
                <button
                  onClick={closeMessageBox}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  {messageBoxTitle}
                </h3>
                <p className="text-gray-700 mb-6 whitespace-pre-wrap">
                  {messageBoxContent}
                </p>
                <div className="flex justify-end space-x-3">
                  {messageBoxConfirmAction && (
                    <button
                      onClick={handleMessageBoxConfirm}
                      className="bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors"
                    >
                      Proceed to WhatsApp
                    </button>
                  )}
                  <button
                    onClick={closeMessageBox}
                    className={`${
                      messageBoxConfirmAction
                        ? "bg-gray-300 text-gray-700 hover:bg-gray-400"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    } py-2 px-4 rounded-lg transition-colors`}
                  >
                    {messageBoxConfirmAction ? "Cancel" : "OK"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Customer Form Modal */}
          {showCustomerForm && (
            <div className="fixed inset-0 bg-white  flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
                  Customer Details
                </h2>
                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  Please fill in your details to proceed with the order.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={customerDetails.name}
                      onChange={(e) =>
                        handleCustomerDetailsChange("name", e.target.value)
                      }
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) =>
                        handleCustomerDetailsChange("email", e.target.value)
                      }
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={customerDetails.phone}
                      onChange={(e) =>
                        handleCustomerDetailsChange("phone", e.target.value)
                      }
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mt-6">
                  <button
                    onClick={() => setShowCustomerForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-400 transition-colors text-sm sm:text-base"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitCustomerForm}
                    disabled={!customerFormValid}
                    className="flex-1 bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Save Details</span>
                  </button>
                </div>
              </div>
            </div>
          )} 
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-3 sm:space-x-4">
                
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                      Cart
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {cartItems.length} items in your cart
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600">
                  ₹{total.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
            {/* Cart Items */}
            <div className="xl:col-span-2 space-y-3 sm:space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-lg shadow-md p-4 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1">
                      <div className="w-12 h-12 sm:w-16 sm:h-16    rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={logo} alt="" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          ₹{item.price} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-3 sm:space-x-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-gray-100 rounded"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 sm:w-12 text-center font-semibold text-sm sm:text-base">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-sm sm:text-base">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="p-2 text-orange-500 hover:bg-orange-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Actions */}
            <div className="space-y-4 sm:space-y-6">
              {/* Customer Info */}
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                    Customer Details
                  </h3>
                  {customerFormValid && (
                    <button
                      onClick={resetCustomerDetails}
                      className="text-blue-600 text-sm hover:underline"
                    >
                      Edit
                    </button>
                  )}
                </div>

                {customerFormValid ? (
                  <div className="space-y-2 text-xs sm:text-sm">
                    <p className="break-words">
                      <strong>Name:</strong> {customerDetails.name}
                    </p>
                    <p className="break-words">
                      <strong>Email:</strong> {customerDetails.email}
                    </p>
                    <p className="break-words">
                      <strong>Phone:</strong> {customerDetails.phone}
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <User className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-xs sm:text-sm mb-3">
                      Add your details to proceed
                    </p>
                    <button
                      onClick={() => setShowCustomerForm(true)}
                      className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-xs sm:text-sm"
                    >
                      Add Details
                    </button>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <h3 className="font-semibold text-gray-800 mb-4 text-sm sm:text-base">
                  Order Summary
                </h3>
                <div className="space-y-2 text-sm sm:text-base">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Package Charge:</span>
                    <span>₹{shipping.toFixed(2)}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-base sm:text-lg">
                    <span>Total:</span>
                    <span className="text-orange-600">₹{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 space-y-3">
                <h3 className="font-semibold text-gray-800 mb-4 text-sm sm:text-base">
                  Quick Actions
                </h3>

                {!customerFormValid && (
                  <div className="bg-amber-50 p-3 rounded-lg mb-4">
                    <p className="text-xs text-amber-700">
                      ⚠️ Please add your customer details first to proceed with
                      order actions.
                    </p>
                  </div>
                )}

                {/* New minimum order validation message */}
                {!isMinimumOrderMet() && (
                  <div className="bg-orange-50 p-3 rounded-lg mb-4">
                    <p className="text-xs text-orange-700">
                      ❌ <strong>Minimum Order Requiorange:</strong> must be at
                      least ₹3,000
                    </p>
                  </div>
                )}

                <button
                  onClick={sendOrderToAdmin}
                  disabled={!customerFormValid || !isMinimumOrderMet()}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Send Order via WhatsApp</span>
                </button>

                <button
                  onClick={handleDownloadQuote}  
                  disabled={
                    isGeneratingPDF ||
                    !customerFormValid ||
                    !isMinimumOrderMet()
                  }
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  {isGeneratingPDF ? (
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                  <span>
                    {isGeneratingPDF ? "Generating..." : "Download Quote"}
                  </span>
                </button>

                {/* <button
                  onClick={sendPDFViaWhatsApp}  
                  disabled={!customerFormValid || !isMinimumOrderMet()}
                  className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Share Quote PDF (WhatsApp)</span>
                </button> */}

                {/* <button
                  onClick={copyOrderDetails}
                  disabled={!customerFormValid || !isMinimumOrderMet()}
                  className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Copy Order Details</span>
                </button> */}

                {/* <div className="bg-amber-50 p-3 rounded-lg">
                  <p className="text-xs text-amber-700">
                    📋 <strong>Alternative:</strong> Use "Copy Order Details" to
                    copy text and paste directly in WhatsApp for quick sharing.
                  </p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
