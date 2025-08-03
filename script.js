const data = {
  SDR: {
    earnings: "$55K avg, $85K top 25%",
    day: "Cold outreach, setting demos, pipeline generation",
    companies: ["Salesforce", "Zoom", "Gong", "Outreach"],
    requirements: "Bachelor’s preferred, strong comm skills",
    advice: "Build a LinkedIn brand, practice cold emails",
    templates: [
      {
        subject: "Aspiring SDR — Your team caught my eye",
        body: "Hi [Hiring Manager],\n\nMy name is [Your Name] and I’m passionate about tech sales. I’ve been following [Company] and I’m impressed by your growth. I’d love to chat about entry-level SDR opportunities.\n\nBest,\n[Your Name]"
      }
    ]
  },
  BDR: {
    earnings: "$60K avg, $95K top 25%",
    day: "Inbound lead qualifying, supporting AEs, outbounding",
    companies: ["HubSpot", "Asana", "Pendo", "Calendly"],
    requirements: "1 year sales experience or internship",
    advice: "Join business dev orgs, practice objection handling",
    templates: [
      {
        subject: "BDR position interest — [Company]",
        body: "Hi [Hiring Manager],\n\nI’m [Your Name], a rising junior with SDR experience. I’m eager to break into B2B SaaS and believe [Company] would be the ideal launchpad.\n\nWould love to connect.\n\nBest,\n[Your Name]"
      }
    ]
  },
  AE: {
    earnings: "$95K avg, $180K top 25%",
    day: "Running demos, closing deals, managing sales cycles",
    companies: ["Oracle", "Google Cloud", "MongoDB", "Twilio"],
    requirements: "2–4 years sales experience",
    advice: "Crush a quota, ask for internal promo, show deals closed",
    templates: [
      {
        subject: "Experienced seller looking to scale impact",
        body: "Hey [Hiring Manager],\n\nAs a top-performing BDR at [Company], I’m ready to own a sales cycle. Your AE role looks like a perfect fit.\n\nLet’s connect?\n\nThanks,\n[Your Name]"
      }
    ]
  },
  AM: {
    earnings: "$90K avg, $160K top 25%",
    day: "Renewals, upsells, client success, relationship building",
    companies: ["Slack", "LinkedIn", "Dropbox", "Intercom"],
    requirements: "Sales or customer success background",
    advice: "Emphasize retention impact + soft skills",
    templates: [
      {
        subject: "AM role — customer-focused and ready",
        body: "Hi [Hiring Manager],\n\nI’m [Your Name], and I’ve supported upsells and renewals across 30+ SMBs in my current role. I’d love to learn about AM roles at [Company].\n\nAll the best,\n[Your Name]"
      }
    ]
  }
};

function showRole(role) {
  const roleData = data[role];
  const html = `
    <h3>${role}</h3>
    <p><strong>Earnings:</strong> ${roleData.earnings}</p>
    <p><strong>Day-to-Day:</strong> ${roleData.day}</p>
    <p><strong>Top Companies:</strong> ${roleData.companies.join(", ")}</p>
    <p><strong>Requirements:</strong> ${roleData.requirements}</p>
    <p><strong>Advice:</strong> ${roleData.advice}</p>
    <h4>Cold Outreach Templates</h4>
    ${roleData.templates.map(t => `<p><strong>${t.subject}</strong><br>${t.body.replace(/\n/g, "<br>")}</p>`).join("")}
  `;
  document.getElementById("role-info").innerHTML = html;
}

function scrollToRoles() {
  document.getElementById("role-picker").scrollIntoView({ behavior: "smooth" });
}

function searchCompany() {
  const val = document.getElementById("searchBar").value.toLowerCase();
  let fakeResult = null;
  if (val.includes("salesforce")) {
    fakeResult = "Salesforce SDRs average $70K, top 25% earn $100K+. Learn to cold call and know CRM language.";
  } else if (val.includes("hubspot")) {
    fakeResult = "HubSpot BDRs average $72K, strong emphasis on consultative selling.";
  } else if (val.includes("oracle")) {
    fakeResult = "Oracle AEs average $110K, with strong six-figure OTEs for enterprise roles.";
  }
  if (fakeResult) {
    document.getElementById("company-salary").innerHTML = "<h3>Company Snapshot</h3><p>" + fakeResult + "</p>";
  } else {
    document.getElementById("company-salary").innerHTML = "";
  }
}
