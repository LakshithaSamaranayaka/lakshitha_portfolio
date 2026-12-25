"use client";

import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiRedis,
  SiTailwindcss,
} from "react-icons/si";

const technologies = [
  { name: "React", Icon: SiReact, color: "#61DAFB", angle: 0 },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF", angle: 40 },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6", angle: 80 },
  { name: "Node.js", Icon: SiNodedotjs, color: "#68A063", angle: 120 },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248", angle: 160 },
  { name: "Express", Icon: SiExpress, color: "#FFFFFF", angle: 200 },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", angle: 240 },
  { name: "Redis", Icon: SiRedis, color: "#DC382D", angle: 280 },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4", angle: 320 },
];

// Shared origin (same spot for every icon) + long-distance curved pathway entry
const SHARED_ORIGIN = {
  x: "-300px",
  y: "-240px",
  z: "380px",
  sweepX: "115px",
  sweepY: "-155px",
};

export default function HeroAnimation() {
  return (
    <div className="ha-container">
      <div className="ha-glow" />

      <div className="ha-scene">
        {/* Golden 3D orbital rings: horizontal unfold -> 3D orbit */}
        <div className="ha-gold-orbit">
          <div className="ha-gold-ring-wrap ha-gold-wrap-one">
            <div className="ha-gold-ring ha-gold-ring-one" />
          </div>
          <div className="ha-gold-ring-wrap ha-gold-wrap-two">
            <div className="ha-gold-ring ha-gold-ring-two" />
          </div>
          <div className="ha-gold-ring-wrap ha-gold-wrap-three">
            <div className="ha-gold-ring ha-gold-ring-three" />
          </div>
        </div>

        {/* Technology icons */}
        <div className="ha-orbit">
          {technologies.map(({ name, Icon, color, angle }, index) => (
            <div
              className="ha-orbit-position"
              key={name}
              style={{
                transform: `rotateY(${angle}deg) translateZ(225px)`,
              }}
            >
              <div
                className="ha-icon-join"
                style={
                  {
                    "--join-x": SHARED_ORIGIN.x,
                    "--join-y": SHARED_ORIGIN.y,
                    "--join-z": SHARED_ORIGIN.z,
                    "--sweep-x": SHARED_ORIGIN.sweepX,
                    "--sweep-y": SHARED_ORIGIN.sweepY,
                    "--join-delay": `${index * 180}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="ha-icon-card" title={name} style={{ color }}>
                  <Icon />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Profile photo */}
        <div className="ha-profile">
          <div className="ha-profile-glow" />
          <img src="/profile.png" alt="Profile portrait" />
        </div>
      </div>

      {/* Floating particles */}
      <div className="ha-particle ha-particle-one" />
      <div className="ha-particle ha-particle-two" />
      <div className="ha-particle ha-particle-three" />
      <div className="ha-particle ha-particle-four" />

      <style jsx>{`
        .ha-container {
          position: relative;
          width: 100%;
          height: 610px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          isolation: isolate;
          perspective: 1800px;
        }

        .ha-glow {
          position: absolute;
          width: 330px;
          height: 330px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(205, 180, 105, 0.16),
            transparent 70%
          );
          filter: blur(25px);
        }

        .ha-scene {
          position: relative;
          width: 460px;
          height: 460px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1100px;
          perspective-origin: 50% 45%;
          transform-style: preserve-3d;
        }

        /* Shared 3D orbit centre */
        .ha-gold-orbit {
          position: absolute;
          left: 40%;
          top: 30%;
          width: 1px;
          height: 1px;
          transform-style: preserve-3d;
          pointer-events: none;
          z-index: 3;
        }

        .ha-gold-ring-wrap {
          position: absolute;
          left: 0;
          top: 0;
          transform-style: preserve-3d;
        }

        .ha-gold-wrap-one {
          animation: ringUnfoldOne 2.45s cubic-bezier(0.16, 1, 0.3, 1) 0.08s
            both;
        }

        .ha-gold-wrap-two {
          animation: ringUnfoldTwo 2.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }

        .ha-gold-wrap-three {
          animation: ringUnfoldThree 2.75s cubic-bezier(0.16, 1, 0.3, 1) 0.32s
            both;
        }

        /* Golden orbital paths */
        .ha-gold-ring {
          position: absolute;
          left: 0;
          top: 0;
          border: 1.5px solid rgba(218, 192, 127, 0.5);
          border-radius: 50%;
          transform-style: preserve-3d;
          box-shadow: 0 0 9px rgba(218, 192, 127, 0.12);
        }

        .ha-gold-ring-one {
          width: 630px;
          height: 630px;
          margin-left: -235px;
          margin-top: -235px;
          animation: goldRotateOne 15s linear infinite;
        }

        .ha-gold-ring-two {
          width: 590px;
          height: 590px;
          margin-left: -245px;
          margin-top: -245px;
          border-color: rgba(218, 192, 127, 0.32);
          animation: goldRotateTwo 20s linear infinite;
        }
        

        .ha-gold-ring-three {
          width: 470px;
          height: 470px;
          margin-left: -185px;
          margin-top: -185px;
          border-color: rgba(218, 192, 127, 0.25);
          animation: goldRotateThree 25s linear infinite;
          
        }


        .ha-orbit {
          position: absolute;
          width: 1px;
          height: 1px;
          left: 50%;
          top: 40%;
          transform-style: preserve-3d;
          animation: orbitRotation 38s linear infinite;
          z-index: 3;
        }

        .ha-orbit-position {
          position: absolute;
          left: 0;
          top: 0;
          width: 74px;
          height: 74px;
          margin-left: -37px;
          margin-top: -37px;
          transform-style: preserve-3d;
        }

        .ha-icon-join {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
          animation: iconJoinPathway 2240ms cubic-bezier(0.16, 1, 0.3, 1)
            var(--join-delay, 0ms) both;
        }

        .ha-icon-card {
          position: relative;
          width: 41px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          border-radius: 13px;
          background: linear-gradient(
            190deg,
            rgba(43, 43, 35, 0.92),
            rgba(13, 14, 12, 0.96)
          );
          border: 1px solid rgba(218, 190, 125, 0.22);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.48),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(18px);
          animation: iconFloat 5s ease-in-out infinite;
          transition: transform 0.4s ease;
        }

        .ha-icon-card::before {
          content: "";
          position: absolute;
          inset: 1px;
          border-radius: 12px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.09),
            transparent 45%
          );
          pointer-events: none;
        }

        .ha-icon-card:hover {
          transform: translateY(-5px) scale(1.08);
          border-color: rgba(231, 204, 145, 0.55);
        }

        .ha-profile {
          position: absolute;
          width: 700px;
          height: 620px;
          bottom: -60px;
          left: 50%;
          transform: translateX(-50%) translateZ(0);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
        }

        .ha-profile img {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center bottom;
        }

        .ha-profile-glow {
          position: absolute;
          width: 330px;
          height: 460px;
          bottom: 35px;
          border-radius: 80%;
          background: #C6A56B;
          filter: blur(45px);
        }

        .ha-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          background: #d9bd7b;
          border-radius: 50%;
          box-shadow: 0 0 12px #d9bd7b;
          animation: particleFloat 4s ease-in-out infinite;
        }

        .ha-particle-one {
          top: 18%;
          left: 15%;
        }

        .ha-particle-two {
          top: 65%;
          left: 8%;
          animation-delay: 1s;
        }

        .ha-particle-three {
          top: 25%;
          right: 12%;
          animation-delay: 2s;
        }

        .ha-particle-four {
          bottom: 15%;
          right: 18%;
          animation-delay: 1.5s;
        }

        @keyframes ringUnfoldOne {
          0% {
            opacity: 0.25;
            transform: rotateX(86deg) rotateY(0deg) scaleY(0.18);
          }
          100% {
            opacity: 1;
            transform: rotateX(-10deg) rotateY(0deg) scaleY(1);
          }
        }

        @keyframes ringUnfoldTwo {
          0% {
            opacity: 0.25;
            transform: rotateX(86deg) rotateY(0deg) scaleY(0.18);
          }
          100% {
            opacity: 1;
            transform: rotateX(15deg) rotateY(0deg) scaleY(1);
          }
        }

        @keyframes ringUnfoldThree {
          0% {
            opacity: 0.25;
            transform: rotateX(86deg) rotateY(0deg) scaleY(0.18);
          }
          100% {
            opacity: 1;
            transform: rotateX(15deg) rotateY(0deg) scaleY(1);
          }
        }

        @keyframes goldRotateOne {
          from {
            transform: rotateX(-10deg) rotateY(0deg);
          }
          to {
            transform: rotateX(-10deg) rotateY(360deg);
          }
        }

        @keyframes goldRotateTwo {
          from {
            transform: rotateX(15deg) rotateY(0deg);
          }
          to {
            transform: rotateX(15deg) rotateY(360deg);
          }
        }

        @keyframes goldRotateThree {
          from {
            transform: rotateX(15deg) rotateY(0deg);
          }
          to {
            transform: rotateX(15deg) rotateY(360deg);
          }
        }

        @keyframes orbitRotation {
          from {
            transform: rotateX(-10deg) rotateY(0deg);
          }
          to {
            transform: rotateX(-10deg) rotateY(360deg);
          }
        }

        @keyframes iconJoinPathway {
          0% {
            opacity: 0;
            transform: translate3d(var(--join-x), var(--join-y), var(--join-z))
              rotateZ(-70deg) scale(0.35);
          }
          42% {
            opacity: 0.95;
            transform: translate3d(var(--sweep-x), var(--sweep-y), 190px)
              rotateZ(-22deg) scale(0.85);
          }
          78% {
            opacity: 1;
            transform: translate3d(26px, -18px, 32px) rotateZ(6deg)
              scale(1.06);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) rotateZ(0deg) scale(1);
          }
        }

        @keyframes iconFloat {
          0%,
          100% {
            translate: 0 0;
          }
          50% {
            translate: 0 -7px;
          }
        }

        @keyframes particleFloat {
          0%,
          100% {
            translate: 0 0;
            opacity: 0.5;
          }
          50% {
            translate: 0 -15px;
            opacity: 1;
          }
        }

        @media (max-width: 760px) {
          .ha-container {
            height: 80%;
            width: 90%;
            left: -5%;
          }

          .ha-scene {
            transform: scale(0.77);
          }
        }

        @media (max-width: 420px) {
          .ha-container {
            height: 420px;
          }

          .ha-scene {
            transform: scale(0.72);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ha-gold-ring-wrap,
          .ha-orbit,
          .ha-icon-join,
          .ha-icon-card {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}