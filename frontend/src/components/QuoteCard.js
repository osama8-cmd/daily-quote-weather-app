import React from "react";
export default function QuoteCard({ quote }) {
  return (
    <div style={{ padding:16, border:"1px solid #ddd", borderRadius:8, marginBottom:12 }}>
      <blockquote style={{ margin:0, fontStyle:"italic" }}>{quote.quote}</blockquote>
      <p style={{ textAlign:"right", marginTop:8 }}>— {quote.author}</p>
    </div>
  );
}
