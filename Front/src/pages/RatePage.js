import RateForm from "../components/RateForm/RateForm";
import ContactInfo from "../components/ContactInfo/ContactInfo";

function Contactpage() {
  return (
    <>
      <div className="contact-main">
        <div className="contact-container">
          <h1 className="contact-title">Rate Us</h1>
          <div className="contact-grid">
            <RateForm />
            <ContactInfo
              email="support@shopbase.com"
              phone="(555) 123-4567"
              address="Rassmaska Tripoli, Lebanon"
              m2f="9:00 AM - 6:00 PM"
              sat="10:00 AM - 4:00 PM"
              sun="Closed"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Contactpage;
