import React from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QR() {
  const surveyUrl = window.location.origin + "/survey";

  return (
    <div className="container" dir="rtl" style={{minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div className="card" style={{textAlign:'center', maxWidth:640}}>
        <h1 style={{color:'#183b8a'}}>סקר הערכת מיומנויות</h1>
        <p style={{color:'#666'}}>סרוק את הקוד או לחץ על הכפתור כדי להתחיל את הסקר</p>

        <div style={{marginTop:20}}>
          <QRCodeSVG value={surveyUrl} size={260} level="H" includeMargin />
        </div>

        <a href="/survey" style={{display:'inline-block', marginTop:14, padding:'10px 18px', background:'#183b8a', color:'#fff', borderRadius:8, textDecoration:'none'}}>התחל</a>
      </div>
    </div>
  );
}
