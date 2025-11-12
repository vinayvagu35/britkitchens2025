import React from "react";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";

function ConsultationCTA() {
  return (
    <section className="py-24 bg-gray-100 text-center">
      <div className="max-w-content mx-auto px-6">
        <h2 className="text-4xl font-heading text-gray-900 mb-6">
          Let’s Design Your Dream Kitchen
        </h2>
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          Get in touch with us today to discuss your bespoke kitchen design,
          worktops, or full home interior solutions. Our experts are here to
          bring your vision to life.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left justify-center items-start max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3">
            <MapPin className="text-primary w-6 h-6" />
            <a
              href="https://www.google.com/maps/place/22+Ullswater+Crescent,+Coulsdon+CR5+2HR"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary transition"
            >
              22 Ullswater Crescent, Coulsdon CR5 2HR
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Phone className="text-primary w-6 h-6" />
            <a
              href="tel:02039479735"
              className="text-gray-700 hover:text-primary transition"
            >
              0203 947 9735
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <MessageCircle className="text-primary w-6 h-6" />
            <a
              href="https://wa.me/447886892069"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary transition"
            >
              +44 7886 892069
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Mail className="text-primary w-6 h-6" />
            <a
              href="mailto:info@britkitchens.co.uk"
              className="text-gray-700 hover:text-primary transition"
            >
              info@britkitchens.co.uk
            </a>
          </div>
        </div>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-primary text-white font-medium rounded-lg hover:opacity-90 transition"
          >
            Book Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}

export default ConsultationCTA;
