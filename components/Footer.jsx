import { site } from "@/data/site";
import SocialIcon from "@/components/SocialIcon";

const socialPlatforms = [
  ["tripadvisor", "Tripadvisor"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["tiktok", "TikTok"]
];

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-about">
          <h3>About Us</h3>
          <p>Our main goal is to always achieve a high level of visitor satisfaction. We provide memorable experiences by sharing the rich cultural heritage of the Toro and Bakiga people with the world.</p>
          <p>Copyright © {new Date().getFullYear()} All rights reserved | <span>{site.name}</span></p>
        </div>
        <div>
          <h3>Location &amp; Contact</h3>
          <p>Ready for an adventure? Contact Us to start planning your visit.</p>
          <p><span>Address:</span> {site.address}<br /><span>Phone:</span> <a href={`tel:${site.phoneHref}`}>{site.phone}</a><br /><span>Email:</span> <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <form className="newsletter" action={`mailto:${site.email}`} method="post" encType="text/plain">
            <label className="sr-only" htmlFor="footer-email">Email address</label>
            <input id="footer-email" name="email" type="email" placeholder="Enter Email" required />
            <button type="submit" aria-label="Send email">→</button>
          </form>
        </div>
        <div>
          <h3>Follow Us</h3>
          <p>Keep posted</p>
          <div className="social-links">
            {socialPlatforms.map(([platform, label]) => (
              <a href={site.socials[platform]} target="_blank" rel="noopener noreferrer" aria-label={`Visit Isunga on ${label}`} key={platform}>
                <SocialIcon platform={platform} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
