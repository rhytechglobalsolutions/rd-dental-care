
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      subject,
      message,
      website,
    } = body;

    // Honeypot spam protection
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string" ||
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "Please check your submitted details." },
        { status: 400 }
      );
    }

    const safeName = name.trim();
    const safeEmail = email.trim();
    const safePhone = phone.trim();
    const safeSubject =
      typeof subject === "string" ? subject.trim().slice(0, 150) : "General enquiry";
    const safeMessage = message.trim();

    if (!safeName || !safePhone || !safeMessage) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
      console.error("Contact form environment variables are missing.");

      return NextResponse.json(
        { error: "Email service is not configured. Please try again later." },
        { status: 500 }
      );
    }

    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      replyTo: safeEmail,
      subject: `New Website Enquiry: ${safeSubject}`,
      text: `
New enquiry received from the RD Dental Care website.

Name: ${safeName}
Email: ${safeEmail}
Phone: ${safePhone}
Subject: ${safeSubject}

Message:
${safeMessage}
      `,
      html: `
        <div style="font-family:Arial,sans-serif;color:#203244;max-width:650px;margin:auto;">
          <div style="background:#082747;padding:28px;color:#ffffff;">
            <h2 style="margin:0;color:#dfbf79;">RD Dental Care</h2>
            <p style="margin:8px 0 0;color:#ffffff;">New Website Enquiry</p>
          </div>

          <div style="padding:28px;border:1px solid #e5e7eb;">
            <h3 style="color:#082747;">Contact Details</h3>

            <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(safePhone)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>

            <h3 style="color:#082747;">Message</h3>
            <p style="line-height:1.7;white-space:pre-wrap;">${escapeHtml(safeMessage)}</p>
          </div>

          <p style="font-size:12px;color:#777;text-align:center;padding:15px;">
            This enquiry was submitted through the RD Dental Care website.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        { error: "Unable to send your enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}
