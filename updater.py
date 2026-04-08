import os
import re

files = [
    "ecommerce-portfolio.html",
    "education-portfolio.html",
    "finance-portfolio.html",
    "fitness-portfolio.html",
    "grocery-portfolio.html",
    "realestate-portfolio.html",
    "salon-portfolio.html",
    "shopping-portfolio.html"
]

navbar_html = """    <nav class="navbar" id="navbar">
        <div class="container nav-container">
            <a href="index.html" class="logo" style="text-decoration:none; font-size:1.8rem; display:flex; align-items:center;">
                <span style="color: var(--primary); font-weight:700;">HRS</span> <span style="color:var(--dark); margin-left:8px; font-weight:600;">Web Solutions</span>
            </a>
            <div class="menu-toggle" id="mobile-menu"><i class="fas fa-bars"></i></div>
            <ul class="nav-menu" id="nav-menu">
                <li><a href="index.html">Home</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="pricing.html">Pricing</a></li>
                <li><a href="portfolio.html" style="color:var(--primary);">Portfolio</a></li>
                <li><a href="why-us.html">Why Us</a></li>
                <li><a href="contact.html" class="nav-btn">Let's Talk</a></li>
            </ul>
        </div>
    </nav>
"""

footer_html = """    <footer class="full-footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4 style="font-size: 1.5rem; color: var(--primary); font-weight:700; border-bottom:0; padding-bottom:0;">HRS <span style="color:var(--white);">Web</span></h4>
                    <p style="margin-top:-10px; margin-bottom: 20px;">Transforming ideas into high-converting digital realities. Your trusted digital partner.</p>
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="pricing.html">Pricing</a></li>
                        <li><a href="portfolio.html">Portfolio</a></li>
                        <li><a href="why-us.html">Why Us</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contact Info</h4>
                    <ul class="footer-links">
                        <li><i class="fas fa-phone-alt" style="margin-right: 10px; color:var(--primary);"></i> <a href="tel:+916390858896">+91 6390858896</a></li>
                        <li><i class="fas fa-envelope" style="margin-right: 10px; color:var(--primary);"></i> <a href="mailto:hrswebsolution@gmail.com">hrswebsolution@gmail.com</a></li>
                        <li><i class="fas fa-map-marker-alt" style="margin-right: 10px; color:var(--primary);"></i> New Delhi, India</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; <span id="year"></span> HRS Web Solutions. All Rights Reserved.</p>
            </div>
        </div>
    </footer>"""

for f in files:
    try:
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Inject Navbar if not exists
        if '<nav class="navbar"' not in content:
            content = content.replace('<body>', '<body>\n' + navbar_html)
        
        # Replace Footer
        if '<footer class="footer">' in content:
            content = re.sub(r'<footer class="footer">.*?</footer>', footer_html, content, flags=re.DOTALL)
            
        # Fix Back Link
        content = content.replace('href="index.html#portfolio"', 'href="portfolio.html"')
        
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        print(f"Updated {f}")
    except Exception as e:
        print(f"Error on {f}: {e}")
