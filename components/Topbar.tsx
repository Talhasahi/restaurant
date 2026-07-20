import { CONTACT_INFO } from "@/lib/data";

export default function Topbar() {
  return (
    <div id="topbar">
      <div className="container">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <div className="top-contact flex flex-wrap">
            <span>
              <i className="fas fa-phone-alt" />
              {CONTACT_INFO.phone}
            </span>
            <span>
              <i className="fas fa-envelope" />
              {CONTACT_INFO.email}
            </span>
            <span>
              <i className="fas fa-map-marker-alt" />
              {CONTACT_INFO.address}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="ttag">
              <i className="fas fa-fire mr-1" />
              Free Delivery Today!
            </span>
            <div className="tsoc">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram" />
              </a>
              <a href="#" aria-label="TikTok">
                <i className="fab fa-tiktok" />
              </a>
              <a href="#" aria-label="YouTube">
                <i className="fab fa-youtube" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
