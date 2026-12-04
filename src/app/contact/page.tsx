import { ContactForm } from "./ContactForm";

const Contact = () => {
  return (
    <>
      <div className="pl-3">
        <div>
          <span className="text-blue-500">const</span>{" "}
          <span className="text-purple-500">ContactForm </span>
          <span className="text-muted-foreground"> = </span>
          <span className="text-blue-500">()</span>
          <span className="text-blue-500"> {"=>"} </span>
          <span className="text-muted-foreground"> {"{"}</span>
        </div>
        <ContactForm />
      </div>
    </>
  );
};

export default Contact;
