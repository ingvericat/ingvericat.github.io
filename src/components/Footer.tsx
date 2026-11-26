import { Button } from "@/components/ui/button";
import { Mail, MapPin, Instagram, Twitter, Linkedin, Send } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-muted/30 py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.webp" alt="" width={40} height={40} className="w-10 h-10" />
              <span className="font-bold text-xl">Ingveri Cat</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Crafting extraordinary gaming experiences across all platforms with passion and innovation.
            </p>
            <div className="flex gap-3">
              <Button asChild size="sm" variant="outline" className="p-2">
                <a
                  href="https://www.instagram.com/ingvericat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ingveri Cat on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="p-2">
                <a
                  href="https://x.com/ingvericat"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ingveri Cat on X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="p-2">
                <a
                  href="https://www.linkedin.com/company/ingveri-cat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ingveri Cat on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="p-2">
                <a
                  href="https://t.me/ingvericat_news"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ingveri Cat on Telegram"
                >
                  <Send className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-muted-foreground">
              <li><a href="#home" className="hover:text-foreground transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
              <li><a href="#portfolio" className="hover:text-foreground transition-colors">Portfolio</a></li>
              <li><a href="/careers" className="hover:text-foreground transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@ingvericat.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>54 State Street, Ste 804 #13648,<br/>Albany, New York 12207 US</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground mb-4 md:mb-0">
            © 2024 Ingveri Cat. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="/cookie-policy" className="hover:text-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}