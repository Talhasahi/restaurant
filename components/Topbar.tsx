import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function Topbar({ dict }: { dict: Dictionary }) {
  return (
    <div id="topbar">
      <div className="container">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <div className="top-contact flex flex-wrap">
            <span>
              <i className="fas fa-phone-alt" />
              {dict.contact.phone}
            </span>
            <span>
              <i className="fas fa-envelope" />
              {dict.contact.email}
            </span>
            <span>
              <i className="fas fa-map-marker-alt" />
              {dict.contact.address}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="ttag">
              <i className="fas fa-fire mr-1" />
              {dict.topbar.freeDelivery}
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
