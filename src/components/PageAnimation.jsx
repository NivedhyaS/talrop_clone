import { useEffect, useState } from "react";
import "./pageAnimation.css";

export default function PageAnimation({ children }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={show ? "page-enter-active" : "page-enter"}>
      {children}
    </div>
  );
}
