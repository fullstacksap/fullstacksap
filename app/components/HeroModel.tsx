export default function HeroModel() {
  return (
    <div className="hero-model-wrap">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
          <style>{`
            @keyframes dash { to { stroke-dashoffset: -24; } }
            @keyframes pulse { 0%,100%{opacity:0.5} 50%{opacity:0.9} }
            @keyframes nodein { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
            .hm-flow { stroke-dasharray:6 6; animation: dash 2s linear infinite; }
            .hm-flow-slow { stroke-dasharray:6 6; animation: dash 2.8s linear infinite; }
            .hm-flow-fast { stroke-dasharray:6 6; animation: dash 1.5s linear infinite; }
            .hm-dot { animation: pulse 2.5s ease-in-out infinite; }
            .hm-node { animation: nodein 0.7s ease both; }
            .hm-node:nth-child(1){animation-delay:0.1s}
            .hm-node:nth-child(2){animation-delay:0.2s}
            .hm-node:nth-child(3){animation-delay:0.3s}
            .hm-node:nth-child(4){animation-delay:0.4s}
            .hm-node:nth-child(5){animation-delay:0.5s}
            .hm-node:nth-child(6){animation-delay:0.6s}
            .hm-node:nth-child(7){animation-delay:0.7s}
            @media (prefers-reduced-motion: reduce) {
              .hm-flow,.hm-flow-slow,.hm-flow-fast{animation:none;stroke-dasharray:none;}
              .hm-dot{animation:none;}
              .hm-node{animation:none;}
            }
          `}</style>
        </defs>

        {/* ── Connectors ── */}
        <line x1="578" y1="310" x2="650" y2="310"
          stroke="#0070f2" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow" opacity="0.4"/>

        <line x1="780" y1="286" x2="820" y2="220"
          stroke="#0070f2" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow-slow" opacity="0.4"/>

        <line x1="870" y1="310" x2="950" y2="310"
          stroke="#0070f2" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow" opacity="0.4"/>

        <line x1="900" y1="196" x2="980" y2="196"
          stroke="#0070f2" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow-fast" opacity="0.4"/>

        <line x1="1040" y1="286" x2="1040" y2="224"
          stroke="#0070f2" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow-slow" opacity="0.4"/>

        <line x1="760" y1="334" x2="730" y2="440"
          stroke="#7f77dd" stroke-width="1" fill="none"
          marker-end="url(#arr)" className="hm-flow" opacity="0.3"/>

        <line x1="840" y1="220" x2="870" y2="440"
          stroke="#7f77dd" stroke-width="1" stroke-dasharray="4 4" fill="none"
          marker-end="url(#arr)" opacity="0.25"/>

        <line x1="980" y1="334" x2="940" y2="440"
          stroke="#7f77dd" stroke-width="1" stroke-dasharray="4 4" fill="none"
          marker-end="url(#arr)" opacity="0.25"/>

        {/* ── Nodes ── */}

        {/* ECC */}
        <g className="hm-node">
          <rect x="490" y="286" width="88" height="48" rx="8"
            fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/>
          <text x="534" y="306" textAnchor="middle" dominantBaseline="central"
            fill="rgba(255,255,255,0.4)" fontSize="12" fontWeight="600" fontFamily="Syne,sans-serif">SAP ECC</text>
          <text x="534" y="322" textAnchor="middle" dominantBaseline="central"
            fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="Inter,sans-serif">Legacy ERP</text>
          <circle cx="490" cy="310" r="3" fill="rgba(255,255,255,0.25)" className="hm-dot"/>
        </g>

        {/* S/4HANA */}
        <g className="hm-node">
          <rect x="650" y="286" width="160" height="48" rx="8"
            fill="rgba(0,112,242,0.1)" stroke="rgba(0,112,242,0.3)" stroke-width="0.5"/>
          <text x="730" y="306" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,150,255,0.85)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">S/4HANA</text>
          <text x="730" y="322" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,150,255,0.45)" fontSize="10" fontFamily="Inter,sans-serif">Core ERP · HANA DB</text>
          <circle cx="650" cy="310" r="3" fill="#0070f2" className="hm-dot" style={{animationDelay:"0.4s"}}/>
        </g>

        {/* BTP */}
        <g className="hm-node">
          <rect x="810" y="172" width="160" height="48" rx="8"
            fill="rgba(0,130,160,0.08)" stroke="rgba(0,180,160,0.25)" stroke-width="0.5"/>
          <text x="890" y="192" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,200,180,0.85)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">SAP BTP</text>
          <text x="890" y="208" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,200,180,0.45)" fontSize="10" fontFamily="Inter,sans-serif">Business Tech Platform</text>
          <circle cx="810" cy="196" r="3" fill="#00b4a0" className="hm-dot" style={{animationDelay:"0.8s"}}/>
        </g>

        {/* CPI */}
        <g className="hm-node">
          <rect x="950" y="286" width="140" height="48" rx="8"
            fill="rgba(0,112,242,0.08)" stroke="rgba(0,112,242,0.25)" stroke-width="0.5"/>
          <text x="1020" y="306" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,150,255,0.85)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">SAP CPI</text>
          <text x="1020" y="322" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,150,255,0.45)" fontSize="10" fontFamily="Inter,sans-serif">Integration Suite</text>
          <circle cx="950" cy="310" r="3" fill="#0070f2" className="hm-dot" style={{animationDelay:"1.2s"}}/>
        </g>

        {/* Fiori */}
        <g className="hm-node">
          <rect x="980" y="172" width="120" height="48" rx="8"
            fill="rgba(0,130,160,0.06)" stroke="rgba(0,180,160,0.22)" stroke-width="0.5"/>
          <text x="1040" y="192" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,200,180,0.85)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">Fiori</text>
          <text x="1040" y="208" textAnchor="middle" dominantBaseline="central"
            fill="rgba(0,200,180,0.45)" fontSize="10" fontFamily="Inter,sans-serif">UX · Web apps</text>
          <circle cx="980" cy="196" r="3" fill="#00b4a0" className="hm-dot" style={{animationDelay:"1.6s"}}/>
        </g>

        {/* ABAP Cloud */}
        <g className="hm-node">
          <rect x="640" y="440" width="160" height="48" rx="8"
            fill="rgba(127,119,221,0.06)" stroke="rgba(127,119,221,0.2)" stroke-width="0.5"/>
          <text x="720" y="460" textAnchor="middle" dominantBaseline="central"
            fill="rgba(160,150,240,0.8)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">ABAP Cloud</text>
          <text x="720" y="476" textAnchor="middle" dominantBaseline="central"
            fill="rgba(160,150,240,0.4)" fontSize="10" fontFamily="Inter,sans-serif">Clean core · Extensions</text>
          <circle cx="640" cy="464" r="3" fill="#7f77dd" className="hm-dot" style={{animationDelay:"2s"}}/>
        </g>

        {/* CAP */}
        <g className="hm-node">
          <rect x="840" y="440" width="160" height="48" rx="8"
            fill="rgba(127,119,221,0.06)" stroke="rgba(127,119,221,0.2)" stroke-width="0.5"/>
          <text x="920" y="460" textAnchor="middle" dominantBaseline="central"
            fill="rgba(160,150,240,0.8)" fontSize="12" fontWeight="700" fontFamily="Syne,sans-serif">SAP CAP</text>
          <text x="920" y="476" textAnchor="middle" dominantBaseline="central"
            fill="rgba(160,150,240,0.4)" fontSize="10" fontFamily="Inter,sans-serif">Cloud App Programming</text>
          <circle cx="840" cy="464" r="3" fill="#7f77dd" className="hm-dot" style={{animationDelay:"2.4s"}}/>
        </g>
      </svg>

      <div className="hero-model-overlay" />
    </div>
  );
}