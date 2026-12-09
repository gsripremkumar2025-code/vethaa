import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { PageHeading } from "../components/store";
import { Button } from "../components/ui/button";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us in Trichy | Vethaa Dairy" },
      {
        name: "description",
        content: "Contact Vethaa Dairy in Trichy at 9988776655 or vethaa@gmail.com.",
      },
      { property: "og:title", content: "Contact Us | Vethaa Dairy" },
      {
        property: "og:description",
        content: "We would love to hear from you. Connect with Vethaa Dairy in Trichy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});
function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    setSent(true);
  }
  return (
    <>
      <PageHeading
        title="Let’s talk dairy."
        description="Questions, feedback or a little hello — we’d love to hear from you."
      />
      <section className="section store-width contact-grid">
        <div>
          {sent ? (
            <div className="empty-state">
              <CheckCircle2 />
              <h2>Thank you for reaching out.</h2>
              <p>
                This is a sample form. Your message was not sent. To contact us, please call or
                email directly.
              </p>
              <Button variant="outline" onClick={() => setSent(false)}>
                Write another message
              </Button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2 className="text-2xl mb-6">Send us a message</h2>
              <div className="form-grid">
                <label className="field">
                  Your name
                  <input name="name" required autoComplete="name" />
                </label>
                <label className="field">
                  Email address
                  <input type="email" name="email" required autoComplete="email" />
                </label>
                <label className="field field-wide">
                  Mobile number
                  <input
                    type="tel"
                    name="mobile"
                    required
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                  />
                </label>
                <label className="field field-wide">
                  Your message
                  <textarea name="message" required rows={5} />
                </label>
              </div>
              <p className="demo-note">
                Sample form only. Messages are not sent or stored. Reach us directly using the phone
                or email beside this form.
              </p>
              <Button type="submit" className="h-11">
                Submit Sample Message
              </Button>
            </form>
          )}
        </div>
        <div>
          <h2 className="text-2xl mb-6">Find us in Trichy</h2>
          <div className="flex flex-col gap-6">
            <div className="flex gap-3">
              <MapPin className="text-primary" size={20} />
              <div>
                <strong className="text-sm">Vethaa Dairy</strong>
                <p className="text-muted-foreground mt-1">Trichy, Tamil Nadu</p>
              </div>
            </div>
            <a className="flex gap-3" href="tel:+919988776655">
              <Phone className="text-primary" size={20} /> +91 99887 76655
            </a>
            <a className="flex gap-3" href="mailto:vethaa@gmail.com">
              <Mail className="text-primary" size={20} /> vethaa@gmail.com
            </a>
          </div>
          <div className="map-placeholder">
            <MapPin />
            <span>Trichy, Tamil Nadu</span>
            <small>Map location preview</small>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Trichy+Tamil+Nadu"
              target="_blank"
              rel="noreferrer"
            >
              Open Trichy in Google Maps ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
