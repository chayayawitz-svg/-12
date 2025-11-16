import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import SkillsRating from "../components/SkillsRating";
import { toast } from "sonner";

const skills = [
  "השפעה וניהול ממשקים",
  "חדשנות ויצירתיות",
  "מחוברות למחלקה לארגון",
  "ראיה עסקית מעבר כרגיל",
  "מקצועיות",
  "פרואקטיביות וראש גדול",
  "ניהול עצמי יכולות ואספקטיביות",
  "העברת מסרים",
];

export default function Survey() {
  const { register, handleSubmit, control, setValue } = useForm({
    defaultValues: Object.fromEntries(skills.map((s) => [s, 0])),
  });

  const watched = useWatch({ control, name: skills as any }) || [];
  const chartData = skills.map((s, i) => ({ subject: s, value: Number(watched[i] ?? 0) }));

  // helper to capture the Recharts chart (SVG) and send PNG to API
  async function captureChartAndSend(name) {
    // find svg inside recharts container
    const svg = document.querySelector(".recharts-surface svg");
    if (!svg) throw new Error("SVG not found");
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBase64 = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));

    const img = new Image();
    img.src = svgBase64;
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });

    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBase64 = canvas.toDataURL("image/png");

    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, chartImage: pngBase64 }),
    });
    return res;
  }

  const onSubmit = handleSubmit(async (data) => {
    try {
      const name = data.name || "לא ידוע";
      const res = await captureChartAndSend(name);
      if (res.ok) {
        toast.success("הגרף נשלח למייל!");
      } else {
        toast.error("שגיאה בשליחה");
      }
    } catch (err) {
      console.error(err);
      toast.error("שגיאה טכנית");
    }
  });

  return (
    <div className="container" dir="rtl">
      <div className="card" style={{maxWidth:900, margin:'24px auto'}}>
        <h1 style={{color:'#183b8a'}}>דרג את המיומנויות</h1>
        <form onSubmit={onSubmit}>
          <div style={{marginTop:12}}>
            <label>שם מלא</label>
            <input {...register("name")} style={{width:'100%', padding:8, marginBottom:8}} />
            <label>אימייל (אופציונלי)</label>
            <input {...register("email")} style={{width:'100%', padding:8, marginBottom:8}} />
          </div>

          <div style={{marginTop:18}}>
            {skills.map((s, idx) => (
              <div key={s}>
                <SkillsRating
                  skill={s}
                  value={Number(watched[idx] ?? 0)}
                  onChange={(val) => setValue(s, val)}
                  name={s}
                />
              </div>
            ))}
          </div>

          <button type="submit" style={{background:'#183b8a', color:'#fff', padding:'10px 16px', borderRadius:8, marginTop:12}}>שלח</button>
        </form>
      </div>

      <div className="card" style={{maxWidth:900, margin:'24px auto'}}>
        <h2 style={{textAlign:'center'}}>תצוגת גרף</h2>
        <div style={{width:'100%', height:500}}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis domain={[0,10]} />
              <Radar dataKey="value" stroke="#183b8a" fill="#183b8a" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
