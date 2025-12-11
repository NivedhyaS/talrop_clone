export default function Contact() {
  return (
    <div
      style={{
        padding: "40px 20px",
        maxWidth: "900px",
        margin: "0 auto"
      }}
    >
      {/* PAGE TITLE */}
      <h1
        style={{
          fontSize: "40px",
          fontWeight: "700",
          textAlign: "center",
          marginBottom: "20px"
        }}
      >
        <span style={{ color: "#16a34a" }}>Contact</span> Us
      </h1>

      {/* DESCRIPTION */}
      <p
        style={{
          fontSize: "18px",
          textAlign: "center",
          color: "#444",
          maxWidth: "700px",
          margin: "0 auto 40px auto",
          lineHeight: "1.6"
        }}
      >
        We’d love to hear from you. Reach out for partnership, support, or general inquiries.
      </p>

      {/* CONTACT INFO */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
          lineHeight: "1.8",
          fontSize: "18px"
        }}
      >
        📍 Kochi, Kerala, India  
        <br />
        📧 info@talrop.com  
        <br />
        📞 +91 98765 43210
      </div>

      {/* CONTACT FORM */}
      <form
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "12px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "8px"
          }}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "12px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "8px"
          }}
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          style={{
            padding: "12px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "8px"
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            padding: "14px",
            background: "#16a34a",
            color: "white",
            fontSize: "18px",
            fontWeight: "600",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
