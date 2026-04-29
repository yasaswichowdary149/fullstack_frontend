import { HiHeart } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand"><HiHeart style={{ marginRight: 6, verticalAlign: 'middle' }} /> MindfulU</div>
          <div className="footer-text">Supporting student mental health &amp; well-being.</div>
          <div className="footer-text">© {new Date().getFullYear()} MindfulU. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
