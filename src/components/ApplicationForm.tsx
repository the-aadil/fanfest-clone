"use client";

import { useState, FormEvent } from "react";

const countries = ["India", "United States", "United Kingdom", "Canada", "Australia", "Philippines", "Indonesia", "Brazil", "Other"];
const niches = ["Gaming & Esports", "Lifestyle & Vlogging", "Fashion & Beauty", "Food & Cooking", "Fitness & Health", "Tech & Reviews", "Music & Entertainment", "Education & How-to", "Travel", "Art & Design", "Comedy & Skits", "Other"];
const followerRanges = ["1K – 10K", "10K – 50K", "50K – 100K", "100K – 500K", "500K – 1M", "1M+"];
const viewRanges = ["Under 1K", "1K – 10K", "10K – 50K", "50K – 100K", "100K – 500K", "500K+"];
const platformValues = ["youtube", "instagram", "tiktok", "twitch", "podcast", "x", "other"];
const platformLabels = ["YouTube", "Instagram", "TikTok", "Twitch", "Podcast", "X (Twitter)", "Other"];
const interestValues = ["panel", "meetgreet", "collab", "brand", "challenge"];
const interestLabels = ["Hosting a Panel or Talk", "Meet & Greet Booth", "Creator Collaborations", "Brand Sponsorship Opportunities", "Live Content Challenges"];
const referralSources = ["Instagram", "YouTube", "TikTok", "From another creator", "Email / Newsletter", "Google Search", "Other"];

export default function ApplicationForm() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const fd = new FormData(form);

    const mapPlatform = (val: string) => {
      const map: Record<string, string> = {
        youtube: "YouTube", tiktok: "TikTok", twitch: "Twitch",
        instagram: "Instagram", x: "Twitter/X", podcast: "Podcast", other: "Other"
      };
      return map[val] || "Other";
    };

    const selectedPlatforms = platformValues
      .filter((_, i) => fd.get(`platform-${i}`) === "on")
      .map(mapPlatform);
    if (selectedPlatforms.length === 0) selectedPlatforms.push("Other");

    const selectedInterests = interestValues.filter((_, i) => fd.get(`interest-${i}`) === "on");

    const payload = {
      personalInfo: {
        name: `${fd.get("fname")} ${fd.get("lname")}`,
        email: fd.get("email"),
        phone: fd.get("phone") || "N/A",
        country: fd.get("country"),
        city: fd.get("city") || "N/A"
      },
      creatorProfile: {
        handle: fd.get("handle"),
        niche: fd.get("niche"),
        platforms: selectedPlatforms,
        followerCount: fd.get("followers"),
        avgViews: fd.get("avg_views") || "N/A",
        profileLinks: [fd.get("channel_link"), fd.get("other_links")].filter(Boolean)
      },
      participationPreferences: {
        panel: selectedInterests.includes("panel"),
        meetAndGreet: selectedInterests.includes("meetgreet"),
        collabs: selectedInterests.includes("collab"),
        brandDeals: selectedInterests.includes("brand"),
        liveChallenges: selectedInterests.includes("challenge")
      },
      additionalDetails: {
        bio: fd.get("bio"),
        previousEventExperience: fd.get("prev_events") || "",
        referralSource: fd.get("referral") || ""
      },
      consents: {
        termsAndConditions: fd.get("terms") === "on",
        mediaConsent: fd.get("media_consent") === "on",
        newsletter: fd.get("newsletter") === "on"
      }
    };

    try {
      const res = await fetch("https://fanfest-2026.onrender.com/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const btn = form.querySelector(".submit-btn") as HTMLButtonElement;
      if (res.ok) {
        if (btn) {
          btn.textContent = "✅ Application Submitted!";
          btn.style.background = "#16a34a";
        }
        form.reset();
      } else {
        const data = await res.json();
        alert("Error: " + data.message);
        if (btn) {
          btn.textContent = "Submit My Application →";
          btn.disabled = false;
        }
      }
    } catch {
      alert("Network error. Is the backend running?");
      const btn = form.querySelector(".submit-btn") as HTMLButtonElement;
      if (btn) {
        btn.textContent = "Submit My Application →";
        btn.disabled = false;
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-section" id="apply">
      <div className="form-wrap">
        <h2 className="form-title">Apply as a Creator</h2>
        <p className="form-sub">Fill in the form below and we&apos;ll review your application within 5–7 business days.</p>

        <form action="#" method="post" onSubmit={handleSubmit}>
          {/* Personal Info */}
          <p className="section-tag" style={{ marginBottom: "1.25rem" }}>Personal Information</p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fname">First Name <span>*</span></label>
              <input type="text" id="fname" name="fname" placeholder="e.g. Alex" required />
            </div>
            <div className="form-group">
              <label htmlFor="lname">Last Name <span>*</span></label>
              <input type="text" id="lname" name="lname" placeholder="e.g. Rivera" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address <span>*</span></label>
              <input type="email" id="email" name="email" placeholder="hello@yoursite.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="text" id="phone" name="phone" placeholder="+91 9876543210" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="country">Country <span>*</span></label>
              <select id="country" name="country" required defaultValue="">
                <option value="" disabled>Select your country</option>
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input type="text" id="city" name="city" placeholder="e.g. Mumbai" />
            </div>
          </div>

          <hr className="form-divider" />

          {/* Creator Profile */}
          <p className="section-tag" style={{ marginBottom: "1.25rem" }}>Creator Profile</p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="handle">Primary Creator Handle / Name <span>*</span></label>
              <input type="text" id="handle" name="handle" placeholder="@yourname" required />
            </div>
            <div className="form-group">
              <label htmlFor="niche">Content Niche <span>*</span></label>
              <select id="niche" name="niche" required defaultValue="">
                <option value="" disabled>Select your niche</option>
                {niches.map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Primary Platform(s) <span>*</span></label>
            <div className="checkbox-group">
              {platformLabels.map((p, i) => (
                <label key={p} className="checkbox-item">
                  <input type="checkbox" name={`platform-${i}`} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="followers">Total Followers / Subscribers <span>*</span></label>
              <select id="followers" name="followers" required defaultValue="">
                <option value="" disabled>Select range</option>
                {followerRanges.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="avg_views">Average Views per Post</label>
              <select id="avg_views" name="avg_views" defaultValue="">
                <option value="" disabled>Select range</option>
                {viewRanges.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="channel_link">Primary Channel / Profile Link <span>*</span></label>
            <input type="url" id="channel_link" name="channel_link" placeholder="https://youtube.com/@yourchannel" required />
          </div>
          <div className="form-group">
            <label htmlFor="other_links">Other Social Media Links</label>
            <input type="text" id="other_links" name="other_links" placeholder="Paste links separated by commas" />
          </div>

          <hr className="form-divider" />

          {/* Participation Preferences */}
          <p className="section-tag" style={{ marginBottom: "1.25rem" }}>Participation Preferences</p>
          <div className="form-group">
            <label>Interested In (Select all that apply)</label>
            <div className="checkbox-group">
              {interestLabels.map((label, i) => (
                <label key={label} className="checkbox-item">
                  <input type="checkbox" name={`interest-${i}`} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="bio">Tell Us About Yourself &amp; Why You Want to Join <span>*</span></label>
            <textarea id="bio" name="bio" placeholder="Share a brief intro, what kind of content you create, and why FanFest 2026 excites you…" required></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="prev_events">Previous Event Experience</label>
            <textarea id="prev_events" name="prev_events" placeholder="Have you attended or participated in fan conventions or creator events before? Tell us about it." style={{ minHeight: "80px" }}></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="referral">How Did You Hear About FanFest 2026?</label>
            <select id="referral" name="referral" defaultValue="">
              <option value="" disabled>Select one</option>
              {referralSources.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>

          <hr className="form-divider" />

          {/* Consent */}
          <div className="form-group">
            <div className="checkbox-group">
              <label className="checkbox-item">
                <input type="checkbox" name="terms" required />
                <span>I agree to FanFest 2026&apos;s Terms &amp; Conditions and Creator Code of Conduct. <span style={{ color: "var(--c-accent)" }}>*</span></span>
              </label>
              <label className="checkbox-item">
                <input type="checkbox" name="media_consent" />
                <span>I consent to photos and videos of me being used in FanFest marketing materials.</span>
              </label>
              <label className="checkbox-item">
                <input type="checkbox" name="newsletter" />
                <span>Keep me updated with FanFest news and future opportunities.</span>
              </label>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit My Application →"}
          </button>
          <p className="form-disclaimer">Applications close June 30, 2026. We&apos;ll respond within 5–7 business days. Limited spots available.</p>
        </form>
      </div>
    </section>
  );
}
