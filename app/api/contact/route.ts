
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { clinics } from "@/lib/site";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      branch,
      subject,
      message,
      website,
    } = body;

    // Honeypot protection
    if (website) {
      return NextResponse.json({ success: true });
    }

    // Validate submitted data
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof branch !== "string" ||
      typeof message !== "string" ||
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      branch.length > 150 ||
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
    const safeBranch = branch.trim();

    const safeSubject =
      typeof subject === "string"
        ? subject.trim().slice(0, 150) || "General enquiry"
        : "General enquiry";

    const safeMessage = message.trim();

    if (
      !safeName ||
      !safeEmail ||
      !safePhone ||
      !safeBranch ||
      !safeMessage
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Validate email address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(safeEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Validate branch against actual clinic data
    const validBranch = clinics.some(
      (clinic) => clinic.branch === safeBranch
    );

    if (!validBranch) {
      return NextResponse.json(
        { error: "Please select a valid clinic." },
        { status: 400 }
      );
    }

    // Environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    const toEmails = parseEmails(process.env.CONTACT_TO_EMAIL);
    const ccEmails = parseEmails(process.env.CONTACT_CC_EMAIL);
    const bccEmails = parseEmails(process.env.CONTACT_BCC_EMAIL);

    if (!apiKey || !fromEmail || toEmails.length === 0) {
      console.error("Contact form environment variables are missing.");

      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    // Initialize Resend
    const resend = new Resend(apiKey);

    // Email content
    const emailText = `
New enquiry received from the RD Dental Care website.

Name: ${safeName}
Email: ${safeEmail}
Phone: ${safePhone}
Preferred Clinic: ${safeBranch}
Treatment / Subject: ${safeSubject}

Message:
${safeMessage}
    `;

    const emailHtml = `
      <div style="font-family:Arial,sans-serif;color:#203244;max-width:650px;margin:auto;">
        <div style="background:#082747;padding:28px;color:#ffffff;">
          <h2 style="margin:0;color:#dfbf79;">RD Dental Care</h2>
          <p style="margin:8px 0 0;color:#ffffff;">New Website Enquiry</p>
        </div>

        <div style="padding:28px;border:1px solid #e5e7eb;">
          <h3 style="color:#082747;">Patient Details</h3>

          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(safePhone)}</p>
          <p><strong>Preferred Clinic:</strong> ${escapeHtml(safeBranch)}</p>
          <p><strong>Treatment / Subject:</strong> ${escapeHtml(safeSubject)}</p>

          <h3 style="color:#082747;">Message</h3>
          <p style="line-height:1.7;white-space:pre-wrap;">${escapeHtml(safeMessage)}</p>
        </div>

        <p style="font-size:12px;color:#777;text-align:center;padding:15px;">
          This enquiry was submitted through the RD Dental Care website.
        </p>
      </div>
    `;

    // Send email through Resend
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmails,
      ...(ccEmails.length > 0 && { cc: ccEmails }),
      ...(bccEmails.length > 0 && { bcc: bccEmails }),
      replyTo: safeEmail,
      subject: `New Website Enquiry: ${safeSubject}`,
      text: emailText,
      html: emailHtml,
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
      message: "Your enquiry has been received successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

// Parse comma-separated email addresses
function parseEmails(value?: string): string[] {
  return (value || "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);
}

// Escape HTML to prevent HTML injection
function escapeHtml(value: string): string {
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
