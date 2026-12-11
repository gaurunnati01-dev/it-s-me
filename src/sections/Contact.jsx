import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";
import { Mail, MessageSquare, User, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:gaurunnati01@gmail.com?subject=${subject}&body=${body}`;
      setIsLoading(false);
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Opened your mail client to send the message directly.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          to_name: "Unnati Gaur",
          from_email: formData.email,
          to_email: "gaurunnati01@gmail.com",
          message: formData.message,
        },
        publicKey
      );
      setIsLoading(false);
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      showAlertMessage("danger", "Something went wrong!");
    }
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen c-space section-spacing" id="contact" style={{ scrollMarginTop: "60px" }}>
      <Particles
        className="absolute inset-0 -z-50"
        quantity={80}
        ease={80}
        color={"#ffffff"}
        refresh
      />
      {showAlert && <Alert type={alertType} text={alertMessage} />}

      <div className="w-full max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-heading">Let's Talk</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 max-w-md">
            Whether you're looking to build a new website, improve your existing
            platform, or bring a unique project to life — I'm here to help.
          </p>
        </div>

        {/* Contact Card */}
        <div className="p-5 sm:p-8 border border-white/10 rounded-2xl bg-midnight/60 backdrop-blur-md shadow-2xl">
          <form className="w-full space-y-5" onSubmit={handleSubmit}>
            {/* Name field */}
            <div>
              <label htmlFor="name" className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-300 uppercase tracking-wider">
                <User className="w-3.5 h-3.5 text-white" />
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="field-input field-input-focus"
                placeholder="Your name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email field */}
            <div>
              <label htmlFor="email" className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-300 uppercase tracking-wider">
                <Mail className="w-3.5 h-3.5 text-white" />
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="field-input field-input-focus"
                placeholder="gaurunnati01@gmail.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Message field */}
            <div>
              <label htmlFor="message" className="flex items-center gap-1.5 mb-2 text-xs font-medium text-neutral-300 uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                className="field-input field-input-focus resize-none"
                placeholder="Tell me about your project or idea..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm sm:text-base font-semibold rounded-xl cursor-pointer transition-all duration-200 bg-gradient-to-r from-royal to-lavender hover:opacity-90 hover:shadow-lg hover:shadow-royal/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <span>Reach me directly at</span>
            <a
              href="mailto:gaurunnati01@gmail.com"
              className="text-neutral-300 hover:text-white transition-colors font-medium"
            >
              gaurunnati01@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
