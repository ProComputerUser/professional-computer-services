import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/contact", async (req, res) => {
    const { firstName, lastName, email, phone, service, message } = req.body;

    console.log(`Received contact form submission for: ${email}`);
    
    if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_FROM_EMAIL) {
      console.warn("SendGrid credentials missing. Simulating success for development.");
      await new Promise(resolve => setTimeout(resolve, 1000));
      return res.status(200).json({ success: true, message: "Simulation: Message would have been sent if SendGrid was configured." });
    }

    try {
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
      
      const msg = {
        to: "sales@procomputer.ie",
        from: process.env.SENDGRID_FROM_EMAIL, // Must be a verified sender in SendGrid
        subject: `New Contact Form Submission: ${service}`,
        text: `
          Name: ${firstName} ${lastName}
          Email: ${email}
          Phone: ${phone}
          Service: ${service}
          Message: ${message}
        `,
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      };

      await sgMail.send(msg);

      res.status(200).json({ success: true, message: "Message sent successfully via SendGrid!" });
    } catch (error: any) {
      console.error("Error sending email via SendGrid:", error);
      if (error.response) {
        console.error(error.response.body);
      }
      res.status(500).json({ success: false, message: "Failed to send message via SendGrid." });
    }
  });

  app.get("/api/test-email", async (req, res) => {
    if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_FROM_EMAIL) {
      return res.status(400).json({ 
        success: false, 
        message: "SendGrid credentials are not configured in Secrets. Please add SENDGRID_API_KEY and SENDGRID_FROM_EMAIL." 
      });
    }

    try {
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
      
      const msg = {
        to: "sales@procomputer.ie",
        from: process.env.SENDGRID_FROM_EMAIL,
        subject: "Test Email from PCS Website (SendGrid)",
        text: "This is a test email to verify the SendGrid configuration is working correctly.",
        html: "<strong>This is a test email to verify the SendGrid configuration is working correctly.</strong>",
      };

      await sgMail.send(msg);

      res.status(200).json({ success: true, message: "Test email sent successfully to sales@procomputer.ie via SendGrid!" });
    } catch (error: any) {
      console.error("Test email error via SendGrid:", error);
      if (error.response) {
        console.error(error.response.body);
      }
      res.status(500).json({ success: false, message: `Error: ${error.message}` });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
