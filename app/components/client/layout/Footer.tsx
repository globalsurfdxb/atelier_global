"use client";

import { useRef } from "react";
import { footerData } from "./data";
import RollButton from "../common/RollButton";
import BlurRevealText from "../animations/BlurRevealText";
import { blurSplit } from "../animations/blurReveal";
import { useBlurInView } from "@/app/hooks/useBlurInView";

export default function Footer() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mode = useBlurInView(titleRef);

  return (
    <footer className="bg-primary text-white pt-20 px-4 pb-0 overflow-clip max-[560px]:pt-16 max-[560px]:px-page">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 pb-12 border-b border-white/20 mb-14 max-[560px]:pb-10 max-[560px]:mb-11">
        <h2 ref={titleRef} className="footer-title m-0 text-white">
          <BlurRevealText text={footerData.title} words={blurSplit(footerData.title, mode)} mode={mode} />
        </h2>
        <RollButton text={footerData.cta.text} link={footerData.cta.href} variant="light" />
      </div>

      <div className="grid grid-cols-5 gap-x-6 gap-y-14 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-y-11">
        {footerData.groups.map((group) => {
          const content = (
            <>
              <h3 className="m-0 mb-4 font-normal text-16 leading-[1.3] tracking-[-0.02em] text-white">{group.title}</h3>
              {group.address ? (
                <p className="m-0 text-14 leading-6 tracking-[-0.02em] text-white/64">
                  {group.address.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < (group.address?.length ?? 0) - 1 && <br />}
                    </span>
                  ))}
                </p>
              ) : (
                <div className="flex flex-col items-start m-0 text-14 leading-6 tracking-[-0.02em] text-white/64">
                  {group.links?.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="transition-colors duration-300 ease-design hover:text-white focus-visible:text-white"
                      >
                        {link.label}
                      </a>
                    ))}
                </div>
              )}
            </>
          );

          return group.ariaLabel ? (
            <nav key={group.title} aria-label={group.ariaLabel}>
              {content}
            </nav>
          ) : (
            <div key={group.title}>{content}</div>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 mt-[104px] text-12 leading-[1.4] tracking-[-0.02em] text-white/64">
        <p className="m-0">{footerData.copyright}</p>
        <p className="m-0">{footerData.rights}</p>
      </div>
    </footer>
  );
}
