import "./pageLoader.css";
import logo from "../assets/talrop_logo.png";

export default function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-stack">

        {/* Always show real logo */}
        <img src={logo} className="loader-logo" />

        {/* Animated ring drawn on top */}
        <svg
          className="ring-svg"
          width="240"
          height="240"
          viewBox="0 0 200 200"
        >
          {/* Outer ring stroke */}
          <circle
            cx="100"
            cy="100"
            r="80"                   // Outer radius (fits Talrop logo perfectly)
            strokeWidth="18"         // Ring thickness matching the logo
            fill="none"
            stroke="url(#halfGradient)" 
            strokeDasharray="502"    // Circumference of circle (2πr ≈ 502)
            strokeDashoffset="502"   // Start fully hidden
            className="ring-stroke"  // Animation applied here
            strokeLinecap="round"
          />

          {/* Gradient: bottom light green → top dark green */}
          <defs>
            <linearGradient id="halfGradient" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#8CC63F" />      {/* Bottom */}
              <stop offset="50%" stopColor="#8CC63F" />
              <stop offset="50%" stopColor="#0A3B47" />     {/* Top */}
              <stop offset="100%" stopColor="#0A3B47" />
            </linearGradient>
          </defs>
        </svg>

      </div>
    </div>
  );
}
