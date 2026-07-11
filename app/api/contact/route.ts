import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, country, projectType, budget, message } = body;

    // Validate required fields
    if (!name || !email || !country || !projectType || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // If Resend API key is configured, send email
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL || "hello@studioarc.design";
    const toEmail = process.env.TO_EMAIL || "studio@studioarc.design";

    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: toEmail,
            subject: `New Project Inquiry from ${name}`,
            html: `
              <h2>New Project Inquiry</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Country:</strong> ${country}</p>
              <p><strong>Project Type:</strong> ${projectType}</p>
              <p><strong>Budget:</strong> ${budget || "Not specified"}</p>
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, "<br>")}</p>
            `,
          }),
        });
      } catch (emailError) {
        console.error("Failed to send email via Resend:", emailError);
      }
    }

    // Log the inquiry (in production, save to database)
    console.log("New contact form submission:", {
      name,
      email,
      country,
      projectType,
      budget,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: "Message received successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
