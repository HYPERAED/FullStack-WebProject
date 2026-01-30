import "./ContactInfo.css"
import { Phone, Mail, MapPin} from "lucide-react";

function ContactInfo({ email, phone, address, m2f, sat, sun }) {
  return (
    <div className="contact-info-section">
      <h2 className="section-title">Contact Information </h2>
      <div className="contact-info-list">
        <div className="contact-info-item">
          <Mail size={24} color="blue" />
          <div>
            <h3>Email</h3>
            <p>{email}</p>
          </div>
        </div>

        <div className="contact-info-item">
          <Phone size={24} color="blue" />
          <div>
            <h3>Phone</h3>
            <p>{phone}</p>
          </div>
        </div>

        <div className="contact-info-item">
          <MapPin size={24} color="blue" />
          <div>
            <h3>Address</h3>
            <p>{address}</p>
          </div>
        </div>
      </div>

      <div className="business-hours">
        <h2 className="section-title">Business Hours</h2>
        <p>
          <span className="s1">Monday - Friday :</span>{" "}
          <span className="s2"> {m2f} </span>
        </p>
        <p>
          <span className="s1">Saturday :</span>{" "}
          <span className="s2"> {sat} </span>{" "}
        </p>
        <p>
          <span className="s1">Sunday :</span>{" "}
          <span className="s2"> {sun} </span>
        </p>
      </div>
    </div>
  );
}

export default ContactInfo;
