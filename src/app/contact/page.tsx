import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch",
  description: "Ready to transform your technology infrastructure? Contact us to discuss how we can help drive your business forward.",
};

const ContactPage = () => {
  return (
    <div className="pt-[150px]">
      <Contact />
    </div>
  );
};

export default ContactPage;
