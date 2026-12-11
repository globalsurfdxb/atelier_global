"use client";
/* eslint-disable */
// GENERATED from the "Homepage v28" design component: markup is a 1:1 translation of its template.
import { Fragment } from "react";
import HomeV3Logic from "./HomeV3Logic";
import "./v3.css";

export default class HomeV3 extends HomeV3Logic {
  render() {
    const v = this.renderVals();
    return (
      <div id="top" className="v3-root" style={{ "width": "100%", "fontFamily": "'Geist', Arial, sans-serif", "color": "#333333", "background": "#FFFFFF", "WebkitFontSmoothing": "antialiased" }}>
        {" "}
        <a className="skip" href="#main">
          {"Skip to content"}
        </a>
        {" "}
        <div className="intro" ref={v.introRef} aria-hidden="true" />
        {" "}
        <div className="navx" ref={v.navRef} onKeyDown={v.menuKey}>
          {" "}
          <div className="nav-row">
            {" "}
            <a className="brand" href="#top" aria-label="Atelier Imad Syed — home" onClick={v.replayIntro} ref={v.brandRef}>
              <span className="brand-in">
                <span className="imk">
                  <span className="ip ip0">
                    <svg viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                      <path className="pk" d="M16.34,7.79L16.44,9.39L16.45,9.82L16.43,10.00L16.49,11.50L24.62,20.20L32.36,12.50L32.36,8.30L26.37,1.84L25.13,0.52L24.57,-0.01L24.27,0.20L23.76,0.66Z" />
                      <path className="pw" d="M17.47,8.00L18.78,9.45L21.23,12.08L23.56,14.54L24.50,15.49L26.30,13.74L31.46,8.60L26.73,3.48L24.78,1.34L24.62,1.18L24.53,1.12L23.89,1.70L22.06,3.44L18.89,6.53L17.53,7.91ZM24.91,16.36L24.95,17.95L24.98,18.48L25.01,18.65L25.47,18.23L26.71,17.01L31.55,12.17L31.49,9.75Z" />
                    </svg>
                  </span>
                  <span className="ip ip1">
                    <svg viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                      <path className="pk" d="M6.84,0.41L6.10,1.08L5.04,2.09L0.05,6.98L0.01,21.54L0.00,30.02L0.02,36.23L0.10,42.69L12.50,55.36L13.89,56.75L14.52,57.35L15.10,56.82L16.26,55.69L20.71,51.27L20.64,20.07L20.65,16.32L20.65,16.16L20.72,16.13L20.72,14.28L16.43,9.99L13.80,7.39Z" />
                      <path className="pw" d="M6.78,1.55L1.13,7.02L14.46,20.47L17.42,17.38L19.85,14.89L16.85,11.81ZM0.97,33.84L0.97,42.35L13.91,55.60L13.93,38.16L14.03,21.35L5.50,12.70L0.84,8.00L0.94,22.50Z" />
                    </svg>
                  </span>
                  <span className="ip ip2">
                    <svg viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                      <path className="pk" d="M32.73,27.24L21.76,38.38L21.76,44.29L33.71,57.09L35.12,55.80L38.27,52.78L41.69,49.45L45.50,45.70L45.50,39.50Z" />
                      <path className="pw" d="M22.67,38.61L29.40,45.69L33.91,50.35L41.80,42.48L43.79,40.47L44.47,39.75L42.87,38.19L39.02,34.52L32.57,28.44ZM22.66,44.15L24.91,46.50L31.65,53.73L33.25,55.41L33.37,52.37L33.38,51.11L25.41,42.73L23.06,40.29L22.54,39.80Z" />
                    </svg>
                  </span>
                  <span className="ip ip3">
                    <svg viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                      <path className="pk" d="M28.29,31.75L32.90,27.07L28.29,31.75L28.23,32.90L28.28,34.84L28.43,36.88L29.41,37.75L30.38,38.53L36.76,32.42L37.44,31.75L37.41,31.73L48.98,20.54L48.98,7.28L48.65,7.06L47.13,5.90L46.97,5.81L46.88,5.87L46.18,6.52L45.09,7.57L28.18,24.41Z" />
                      <path className="pw" d="M43.21,10.66L31.64,22.19L30.08,23.80L29.66,24.27L29.48,24.53L29.45,24.59L29.45,24.65L29.54,24.76L29.86,25.03L30.22,25.29L47.85,7.68L47.32,7.21L47.13,7.10L47.01,7.09L46.90,7.13L46.59,7.34L46.13,7.77ZM31.06,25.70L32.32,26.94L34.37,28.85L36.21,30.54L36.84,31.07L41.96,26.16L48.16,20.13L48.11,8.61L38.19,18.50L32.34,24.40ZM31.03,35.45L31.09,36.80L36.10,31.79L33.52,29.32L30.95,26.89L30.96,31.87Z" />
                    </svg>
                  </span>
                  <span className="ip-s">
                    <svg viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                      <path d="M19.84,4.42c1.92-1.85,3.75-3.6,4.06-3.89C24.21.24,24.51,0,24.57,0c.1,0,1.83,1.84,6.14,6.52l1.65,1.78v2.1s0,2.1,0,2.1l-7.77,7.73-.53-.58c-2.57-2.84-3.37-3.66-3.41-3.48-.02.1-.02,8.04.01,17.64l.05,17.46-3.04,3.03c-1.67,1.67-3.09,3.04-3.15,3.04-.05,0-1.44-1.38-3.07-3.06-1.64-1.68-4.86-4.98-7.16-7.32L.1,42.69l-.06-4.91C0,35.08-.01,27.05.01,19.93L.05,6.98l2.83-2.78c1.55-1.53,3.08-3.01,3.39-3.28l.57-.51,4.77,4.79c2.62,2.63,4.79,4.79,4.82,4.79s.02-.5-.02-1.1l-.07-1.1L19.84,4.42ZM17.47,8c-.02-.05,1.55-1.62,3.48-3.49,1.93-1.86,3.54-3.39,3.58-3.39.04,0,.2.15.36.34.25.3,3.17,3.47,5.72,6.22l.85.92-3.45,3.44c-1.9,1.9-3.48,3.45-3.51,3.45C24.41,15.49,17.51,8.14,17.47,8H17.47ZM1.74,6.42c.33-.32,1.6-1.55,2.82-2.73l2.22-2.14,5.07,5.16c2.79,2.84,5.73,5.84,6.54,6.67l1.46,1.51-1.37,1.4c-.75.76-1.96,2.02-2.69,2.79l-1.33,1.39L1.13,7.02,1.74,6.42ZM35.9,16.71c4.25-4.23,8.46-8.42,9.35-9.3.9-.88,1.67-1.6,1.72-1.6s.41.26.82.59c.42.32.85.66.97.74l.22.14v6.63s0,6.63,0,6.63l-.84.81c-.46.45-2.15,2.08-3.75,3.62-1.6,1.54-3.82,3.690-4.94,4.78l-2.04,1.98,1.27,1.22c.7.67,2.52,2.42,4.05,3.89l2.77,2.66v6.2s-3.28,3.23-3.28,3.23c-3.5,3.43-7.53,7.3-8.14,7.83l-.37.33-2.12-2.27c-5.23-5.59-6.14-6.57-7.93-8.49l-1.9-2.04v-5.91l3.27-3.32,3.26-3.31-.06-3.67-.05-3.67L35.9,16.71ZM36.52,17.32c3.96-3.96,7.94-7.91,8.84-8.78,1.14-1.13,1.47-1.49,1.73-1.45.15.01.28.17.54.39l.22.2-8.82,8.8-8.81,8.81-.28-.2c-.15-.11-.36-.29-.46-.39C29.31,24.51,29.55,24.26,36.52,17.32H36.52ZM.97,33.84c0-4.68-.03-12.41-.07-17.18l-.06-8.66,2.18,2.19c1.2,1.21,4.17,4.21,6.59,6.68l4.42,4.48-.06,8c-.03,4.41-.06,12.12-.06,17.13v9.12s-2.930-3-2.93-3c-1.61-1.65-4.53-4.63-6.47-6.63l-3.54-3.62V33.84ZM31.06,25.7s3.82-3.9,8.51-8.58l8.54-8.51.05,11.52-.99.97c-3.69,3.61-10.26,9.94-10.33,9.97C36.75,31.1,31.12,25.86,31.06,25.7H31.06ZM24.91,16.36l3.29-3.31,3.29-3.3.03,1.21.03,1.21-3.24,3.24c-1.78,1.79-3.26,3.24-3.3,3.24-.03,0-.06-.51-.08-1.15L24.91,16.36ZM31.02,35.34c-.03-.79-.07-3.02-.07-4.95v-3.5s1.33,1.25,1.33,1.25c.74.7,1.9,1.8,2.58,2.46l1.24,1.19-5.01,5.01L31.02,35.34ZM30.38,38.53c.05,0,1.5-1.38,3.2-3.06,1.71-1.68,3.14-3.05,3.18-3.05.03,0,.74.65,1.58,1.45.84.79,2.55,2.43,3.81,3.63,1.26,1.2,2.3,2.22,2.32,2.25.01.04-2.36,2.44-5.27,5.33l-5.29,5.27-1.42-1.45c-1.57-1.61-4.63-4.8-7.76-8.11l-2.06-2.18,2.78-2.85,2.78-2.86.05,1.94c.03,1.11.1,1.98.15,2.04.06.04.5.44.98.87C29.9,38.18,30.34,38.53,30.38,38.53H30.38ZM22.66,44.15l-.05-2.17-.07-2.18.24.21c.25.22,4.64,4.8,8.28,8.65l2.32,2.45v.57c0,.3-.03,1.27-.07,2.14l-.06,1.59-.89-.92c-.48-.51-2.12-2.26-3.620-3.88-1.51-1.63-3.49-3.75-4.4-4.71L22.66,44.15ZM22.66,44.15" />
                    </svg>
                  </span>
                </span>
                <span className="ihair" />
                <span className="irow irow1">
                  <svg viewBox="60 0 252 24.6" aria-hidden="true" focusable="false">
                    <path className="il1" d="M72.56,3.44h4.24l9.52,19.7h-4.19l-1.58-3.31h-11.51l-1.52,3.31h-4.21L72.56,3.44ZM78.98,16.54l-4.26-8.95-4.15,8.95H78.98ZM78.98,16.54" />
                    <path className="il1" d="M103.39,6.95h-7.27v-3.51h18.54v3.51h-7.28v16.19h-3.99V6.95ZM103.39,6.95" />
                    <path className="il1" d="M126.98,3.44h16.78v3.51h-12.78v3.93h11.32v3.29h-11.32v5.49h13.04v3.48h-17.04V3.44ZM126.98,3.44" />
                    <path className="il1" d="M156.52,3.44h4v16.2h11.46v3.5h-15.46V3.44ZM156.52,3.44" />
                    <path className="il1" d="M183.41,3.44h4.02v19.7h-4.02Z" />
                    <path className="il1" d="M200.59,3.44h16.77v3.51h-12.78v3.93h11.32v3.29h-11.32v5.49h13.05v3.48h-17.04V3.44ZM200.59,3.44" />
                    <path className="il1" d="M230.13,3.44h10.02q2.27,0,3.93.48t2.76,1.37,1.63,2.18c.36.85.54,1.83.54,2.91,0,.73-.09,1.42-.26,2.09-.18.66-.45,1.26-.82,1.82-.36.55-.82,1.05-1.38,1.48q-.83.65-1.95,1.07l4.28,6.3h-4.89l-3.7-5.59h-6.16s0,5.59,0,5.59h-4V3.44ZM240.25,14.09c.76,0,1.42-.09,1.98-.27.57-.18,1.05-.43,1.43-.75.38-.31.67-.7.86-1.16.18-.46.28-.97.28-1.53q0-1.650-1.14-2.55-1.13-.9-3.41-.9h-6.12v7.16H240.25ZM240.25,14.09" />
                  </svg>
                </span>
                <span className="irow irow2">
                  <svg viewBox="60 31.2 252 24" aria-hidden="true" focusable="false">
                    <path className="il2" d="M63.31,33.91h4.02v19.7h-4.02Z" />
                    <path className="il2" d="M80.5,33.91h4l7.16,7.19,7.15-7.19h4v19.7h-4v-14.17l-7.15,6.9-7.16-6.9v14.17h-4V33.91ZM80.5,33.91" />
                    <path className="il2" d="M123.2,33.91h4.24l9.53,19.7h-4.2l-1.58-3.31h-11.51l-1.52,3.31h-4.21L123.2,33.91ZM129.62,47.01l-4.26-8.95-4.15,8.95H129.62ZM129.62,47.01" />
                    <path className="il2" d="M148.09,33.91h7.23q3.16,0,5.49.68t3.86,1.95,2.28,3.08.75,4.06-.74,3.97-2.27,3.15-3.85,2.08-5.5.75h-7.25V33.91ZM156.3,50.16c1.19,0,2.24-.15,3.14-.46.9-.31,1.65-.74,2.250-1.3.6-.57,1.05-1.25,1.35-2.04q.46-1.21.46-2.68,0-1.45-.46-2.61c-.3-.78-.75-1.44-1.35-1.98q-.9-.81-2.25-1.26c-.9-.29-1.95-.44-3.14-.44h-4.21v12.77H156.3ZM156.3,50.16" />
                    <path className="il2" d="M197.34,47.75c.71.41,1.43.77,2.17,1.09.73.33,1.5.6,2.29.82q1.18.33,2.49.51t2.78.18q1.77,0,3.02-.23c.83-.16,1.51-.37,2.04-.65.52-.27.9-.59,1.14-.97.24-.38.36-.79.36-1.24,0-.71-.3-1.28-.9-1.69-.59-.42-1.51-.63-2.75-.63q-.82,0-1.73.11c-.6.07-1.22.15-1.84.23q-.92.13-1.82.24c-.6.07-1.17.1-1.69.1q-1.33,0-2.550-.34-1.21-.34-2.15-1.02c-.63-.45-1.13-1.02-1.5-1.7-.36-.68-.55-1.47-.55-2.38,0-.54.07-1.08.22-1.6.15-.53.38-1.04.71-1.52q.48-.73,1.25-1.35c.51-.42,1.13-.78,1.86-1.08.73-.3,1.57-.54,2.52-.71q1.43-.26,3.26-.26,1.32,0,2.66.15c.89.09,1.76.23,2.6.41.84.17,1.66.38,2.44.63.78.25,1.51.53,2.18.83l-1.75,3.23c-.56-.25-1.15-.47-1.79-.68-.64-.21-1.31-.38-2-.53-.7-.16-1.42-.27-2.17-.36q-1.11-.14-2.27-.14c-1.1,0-2.01.08-2.72.24-.71.16-1.27.36-1.69.61-.42.25-.72.53-.88.84q-.24.45-.24.91c0,.59.26,1.07.79,1.44.53.38,1.34.56,2.42.56.43,0,.94-.03,1.51-.09.56-.07,1.16-.13,1.78-.21.63-.07,1.27-.15,1.92-.21.65-.06,1.28-.09,1.9-.09q1.74,0,3.08.39,1.34.39,2.25,1.11.91.73,1.37,1.76c.31.68.47,1.45.47,2.3q0,1.7-.79,3.03c-.52.89-1.27,1.63-2.24,2.24q-1.46.92-3.51,1.39-2.05.47-4.58.47c-1.11,0-2.19-.07-3.25-.21-1.06-.14-2.07-.33-3.04-.59-.97-.26-1.9-.56-2.77-.92-.88-.36-1.7-.75-2.45-1.18L197.34,47.75ZM197.34,47.75" />
                    <path className="il2" d="M236.33,48.73l-8.61-14.82h4.53l6.06,11.21,5.99-11.21h4.52l-8.5,14.8v4.9h-3.99V48.73ZM236.33,48.73" />
                    <path className="il2" d="M259.91,33.91h16.78v3.51h-12.78v3.93h11.31v3.29h-11.31v5.48h13.04v3.49h-17.04V33.91ZM259.91,33.91" />
                    <path className="il2" d="M289.45,33.91h7.23q3.16,0,5.49.68t3.87,1.95,2.28,3.08.75,4.06-.75,3.97-2.27,3.15-3.85,2.08-5.5.75h-7.25V33.91ZM297.66,50.16q1.790,0,3.14-.46c.9-.31,1.65-.74,2.25-1.3q.9-.85,1.35-2.04.45-1.21.46-2.68,0-1.45-.46-2.61-.45-1.17-1.35-1.98-.91-.81-2.25-1.26-1.35-.44-3.14-.44h-4.21v12.77H297.66ZM297.66,50.16" />
                  </svg>
                </span>
              </span>
            </a>
            {" "}
            <div className="nav-r">
              {" "}
              <button type="button" className="thm" aria-label={v.themeLabel} aria-pressed={v.themeDark} onClick={v.toggleTheme}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.3" />
                  <path className="thm-h" d="M9 1.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
                </svg>
              </button>
              {" "}
              <a className="cport" href="#">
                <span className="cport-t">
                  {"Client Portal"}
                </span>
                <svg className="cport-arr" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M1.5 8.5 8.5 1.5M3 1.5h5.5V7" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>
              {" "}
              {v.closed && (
                <>
                {" "}
                <button type="button" className="mtog" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu-v2" onClick={v.openMenu} ref={v.burgerRef}>
                  <span>
                    {"Menu"}
                  </span>
                  <svg width="24" height="10" viewBox="0 0 24 10" fill="none" aria-hidden="true">
                    <line x1="0" y1="1" x2="24" y2="1" stroke="currentColor" strokeWidth="1.5" />
                    <line className="l2" x1="0" y1="9" x2="24" y2="9" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                {" "}
                </>
              )}
              {" "}
              {v.menuOpen && (
                <>
                {" "}
                <button type="button" className="mtog" aria-label="Close menu" aria-expanded="true" aria-controls="site-menu-v2" onClick={v.closeMenu} ref={v.closeRef}>
                  <span>
                    {"Close"}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.6" />
                    <line x1="14" y1="2" x2="2" y2="14" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                {" "}
                </>
              )}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={`fsm ${v.fsmCls}`} aria-hidden={v.menuHidden}>
            {" "}
            <div className="fsm-in">
              {" "}
              <nav id="site-menu-v2" className="fsm-nav" aria-label="Primary">
                {" "}
                <ol className="fsm-list">
                  {" "}
                  <li className="fsm-li fsm-i0">
                    <a className="fsm-a" href="#portfolio-v6" onClick={v.closeMenu} tabIndex={v.menuTab}>
                      <span className="fsm-n">
                        {"01"}
                      </span>
                      <span className="fsm-w">
                        <span className="fsm-t">
                          {"Portfolio"}
                        </span>
                      </span>
                    </a>
                  </li>
                  {" "}
                  <li className="fsm-li fsm-i1">
                    <a className="fsm-a" href="#overview-v5" onClick={v.closeMenu} tabIndex={v.menuTab}>
                      <span className="fsm-n">
                        {"02"}
                      </span>
                      <span className="fsm-w">
                        <span className="fsm-t">
                          {"Studio"}
                        </span>
                      </span>
                    </a>
                  </li>
                  {" "}
                  <li className="fsm-li fsm-i2">
                    <a className="fsm-a" href="#" onClick={v.closeMenu} tabIndex={v.menuTab}>
                      <span className="fsm-n">
                        {"03"}
                      </span>
                      <span className="fsm-w">
                        <span className="fsm-t">
                          {"Journal"}
                        </span>
                      </span>
                    </a>
                  </li>
                  {" "}
                  <li className="fsm-li fsm-i3">
                    <a className="fsm-a" href="#" onClick={v.closeMenu} tabIndex={v.menuTab}>
                      <span className="fsm-n">
                        {"04"}
                      </span>
                      <span className="fsm-w">
                        <span className="fsm-t">
                          {"Contact"}
                        </span>
                      </span>
                    </a>
                  </li>
                  {" "}
                  <li className="fsm-li fsm-i4">
                    <a className="fsm-a" href="#" onClick={v.closeMenu} tabIndex={v.menuTab}>
                      <span className="fsm-n">
                        {"05"}
                      </span>
                      <span className="fsm-w">
                        <span className="fsm-t">
                          {"Client Portal"}
                          <svg className="fsm-arr" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                            <path d="M5 17 17 5M8 5h9v9" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        </span>
                      </span>
                    </a>
                  </li>
                  {" "}
                </ol>
                {" "}
              </nav>
              {" "}
              <div className="fsm-side">
                {" "}
                <div className="fsm-col">
                  <p className="fsm-h">
                    {"Studio"}
                  </p>
                  <p className="fsm-v">
                    {"Office 1001, SIT Tower,"}
                    <br />
                    {"Dubai Silicon Oasis,"}
                    <br />
                    {"Dubai, UAE"}
                  </p>
                </div>
                {" "}
                <div className="fsm-col">
                  <p className="fsm-h">
                    {"Call"}
                  </p>
                  <div className="fsm-v">
                    <a className="ul" href="tel:+97143798248" tabIndex={v.menuTab}>
                      {"+971 4 379 8248"}
                    </a>
                    <a className="ul" href="tel:+971564030860" tabIndex={v.menuTab}>
                      {"+971 56 403 0860"}
                    </a>
                  </div>
                </div>
                {" "}
                <div className="fsm-col">
                  <p className="fsm-h">
                    {"Write"}
                  </p>
                  <div className="fsm-v">
                    <a className="ul" href="mailto:info@atelierimadsyed.com" tabIndex={v.menuTab}>
                      {"info@atelierimadsyed.com"}
                    </a>
                  </div>
                </div>
                {" "}
                <div className="fsm-col">
                  <p className="fsm-h">
                    {"Social"}
                  </p>
                  <div className="fsm-v">
                    <a className="ul" href="#" tabIndex={v.menuTab}>
                      {"Instagram"}
                    </a>
                    <a className="ul" href="#" tabIndex={v.menuTab}>
                      {"LinkedIn"}
                    </a>
                    <a className="ul" href="#" tabIndex={v.menuTab}>
                      {"Facebook"}
                    </a>
                    <a className="ul" href="#" tabIndex={v.menuTab}>
                      {"YouTube"}
                    </a>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <main id="main" style={{ "position": "static" }}>
          {" "}
          <section className="hs" aria-label="Introduction" ref={v.heroRef}>
            {" "}
            <div className="hs-pin">
              {" "}
              <canvas className="hs-cv" ref={v.heroCvRef} role="img" aria-label="A villa floor plan on a blueprint grid rises into a 3D line drawing, then a shaded pencil study and finally a finished evening render as the page scrolls." />
              {" "}
              <div className="hs-ov" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "background": "#333333", "opacity": v.heroOverlay }} />
              {" "}
              <div className="hs-grad" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "background": "linear-gradient(90deg, rgba(51,51,51,.32) 0%, rgba(51,51,51,.14) 45%, rgba(51,51,51,0) 62%), linear-gradient(0deg, rgba(51,51,51,.42) 0%, rgba(51,51,51,.26) 40%, rgba(51,51,51,0) 66%)" }} />
              {" "}
              <nav className="hn" ref={v.heroNavRef} aria-label="Explore the studio">
                {" "}
                <a className="hn-i hn-ra hn-d0" href="#overview-v5" style={{ "left": "21.962%", "top": "39.511%" }}>
                  <span className="hn-ln" aria-hidden="true" />
                  <span className="hn-dot" aria-hidden="true" />
                  <span className="hn-box">
                    <span className="hn-lb">
                      {"Studio"}
                    </span>
                    <span className="hn-sub">
                      {"Who We Are"}
                    </span>
                  </span>
                </a>
                {" "}
                <a className="hn-i hn-ra hn-d1" href="#" style={{ "left": "51.462%", "top": "41.278%" }}>
                  <span className="hn-ln" aria-hidden="true" />
                  <span className="hn-dot" aria-hidden="true" />
                  <span className="hn-box">
                    <span className="hn-lb">
                      {"People"}
                    </span>
                    <span className="hn-sub">
                      {"The Team Behind the Work"}
                    </span>
                  </span>
                </a>
                {" "}
                <a className="hn-i hn-la hn-d2" href="#portfolio-v6" style={{ "left": "81.013%", "top": "54.567%" }}>
                  <span className="hn-ln" aria-hidden="true" />
                  <span className="hn-dot" aria-hidden="true" />
                  <span className="hn-box">
                    <span className="hn-lb">
                      {"Portfolio"}
                    </span>
                    <span className="hn-sub">
                      {"A Curated Collection of Work"}
                    </span>
                  </span>
                </a>
                {" "}
                <a className="hn-i hn-ra hn-d3" href="#" style={{ "left": "53.712%", "top": "69.167%" }}>
                  <span className="hn-ln" aria-hidden="true" />
                  <span className="hn-dot" aria-hidden="true" />
                  <span className="hn-box">
                    <span className="hn-lb">
                      {"Journal"}
                    </span>
                    <span className="hn-sub">
                      {"Stories & Insights"}
                    </span>
                  </span>
                </a>
                {" "}
              </nav>
              {" "}
              <div className="hs-copy" style={{ "position": "absolute", "left": "0", "right": "0", "top": "clamp(150px, 20vw, 288px)", "padding": "0 var(--m) 0 clamp(20px, 3.3vw, 48px)", "color": "#FFFFFF" }}>
                {" "}
                <h1 style={{ "margin": "0", "fontWeight": "400", "fontSize": "clamp(44px, 7.4vw, 106px)", "lineHeight": ".9", "letterSpacing": "-0.05em", "color": "#FFFFFF" }}>
                  {" "}
                  <span style={{ "display": "block" }}>
                    {"Architecture"}
                  </span>
                  {" "}
                  <span style={{ "display": "block" }}>
                    {"as experience."}
                  </span>
                  {" "}
                </h1>
                {" "}
                <div className="hero-col" style={{ "marginTop": "80px", "display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "64px" }}>
                  {" "}
                  <p style={{ "margin": "0", "fontSize": "14px", "lineHeight": "16.8px", "letterSpacing": "-0.04em", "color": "#FFFFFF" }}>
                    {"Award-Winning Architectural Consultancy. Dubai"}
                  </p>
                  {" "}
                  <a className="rb rb-red" href="#portfolio-v6">
                    <span className="rb-in">
                      <span>
                        {"Portfolio"}
                      </span>
                      <span aria-hidden="true">
                        {"Portfolio"}
                      </span>
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="overview-v5" className="tun" aria-label="About" ref={v.tunRef} style={{ "position": "relative", "background": "#FFFFFF", "color": "#333333" }}>
            {" "}
            <div className="tun-pin" ref={v.tunPinRef} style={{ "position": "relative", "height": "clamp(640px, 62.5vw, 900px)", "overflow": "clip", "display": "flex", "alignItems": "center", "justifyContent": "center", "perspective": "1200px", "userSelect": "none" }}>
              {" "}
              <div className="ab2" ref={v.tunTitleRef}>
                {" "}
                <h2 className="tag ab2-tag" ref={v.abTagRef} style={{ "margin": "0", "fontWeight": "400" }}>
                  {"Overview"}
                </h2>
                {" "}
                <p className="sr-only">
                  {"Atelier Imad Syed is an award-winning UAE-based architectural studio crafting bespoke, innovative spaces. Its designs unite emotion, functionality and timeless elegance."}
                </p>
                {" "}
                <p className="ab2-t" ref={v.ovParaRef} aria-hidden="true">
                  {v.abS1.map((w, i_w) => (
                    <Fragment key={i_w}>
                    <span className="ab-w">
                      {w.chars.map((c, i_c) => (
                        <Fragment key={i_c}>
                        <span className="ab-c">
                          {c.ch}
                        </span>
                        </Fragment>
                      ))}
                    </span>
                    {w.sp}
                    </Fragment>
                  ))}
                  <br />
                  {v.abS2.map((w, i_w) => (
                    <Fragment key={i_w}>
                    <span className="ab-w">
                      {w.chars.map((c, i_c) => (
                        <Fragment key={i_c}>
                        <span className="ab-c">
                          {c.ch}
                        </span>
                        </Fragment>
                      ))}
                    </span>
                    {w.sp}
                    </Fragment>
                  ))}
                </p>
                {" "}
                <div className="ab-cta" ref={v.abCtaRef}>
                  <a className="rb rb-red" href="#">
                    <span className="rb-in">
                      <span>
                        {"Learn More"}
                      </span>
                      <span aria-hidden="true">
                        {"Learn More"}
                      </span>
                    </span>
                  </a>
                </div>
                {" "}
              </div>
              {" "}
              <div ref={v.tunPromptRef} aria-hidden="true" style={{ "position": "absolute", "left": "50%", "bottom": "32px", "zIndex": "20", "transform": "translateX(-50%)", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "pointerEvents": "none", "fontSize": "11px", "letterSpacing": ".3em", "textTransform": "uppercase", "color": "#565656" }}>
                {" "}
                <span>
                  {"Scroll"}
                </span>
                {" "}
                <span className="ov-cue-l" style={{ "display": "block", "width": "1px", "height": "24px", "background": "#565656" }} />
                {" "}
              </div>
              {" "}
              <div aria-hidden="true" style={{ "position": "absolute", "inset": "0", "zIndex": "1", "pointerEvents": "none", "transformStyle": "preserve-3d" }}>
                {" "}
                <div className="skt" ref={v.sktRef0}>
                  <canvas className="skt-cv" aria-hidden="true" />
                </div>
                {" "}
                <div className="skt" ref={v.sktRef1}>
                  <canvas className="skt-cv" aria-hidden="true" />
                </div>
                {" "}
              </div>
              {" "}
              <div className="abm" ref={v.abMapRef}>
                {" "}
                <svg className="abm-svg" viewBox="60 36 930 664" role="img" aria-label="Map of the United Arab Emirates showing the seven emirates: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah" focusable="false">
                  {" "}
                  <g className="abm-ems">
                    <path className="abm-e abm-e0" d="M293.7 238.1L291.7 238.3L292.5 241.3L293.7 241.8ZM321.8 285.7L323.2 287.7L325.3 289.9L326.1 285.7L324.6 283.5L322.4 283.4ZM244.4 304.5L245.5 302.3L244.4 300.0L242.8 300.0L242.3 302.0L243.5 304.0ZM114.4 337.2L113.5 334.6L112.2 334.8L110.8 337.7L112.8 339.5ZM209.7 352.6L208.4 346.5L204.9 344.5L202.0 346.9L200.2 350.1L201.6 353.6L203.9 354.9L204.9 357.3L204.6 364.6L205.4 365.3L205.8 357.6L208.3 352.7ZM84.7 367.5L86.4 367.1L86.5 365.8L85.3 364.6L83.6 366.3ZM326.1 382.7L327.5 382.9L327.8 381.0L327.0 378.7L324.6 379.9L324.2 381.2ZM251.5 390.1L255.7 386.9L257.9 380.4L256.3 376.5L254.7 374.0L251.8 373.5L246.7 375.0L244.8 376.4L243.8 378.0L242.6 384.7L243.2 386.7L247.5 392.6L248.9 390.8L249.9 392.4ZM346.2 386.4L344.8 386.1L343.3 383.9L342.4 383.9L341.6 385.4L341.9 386.7L343.8 388.6L345.8 388.3ZM364.5 391.9L363.9 389.8L364.2 387.4L365.1 385.9L365.0 383.4L363.0 383.9L359.3 383.7L358.4 384.4L354.9 384.9L349.3 387.2L347.7 388.9L350.2 389.6L351.0 391.3L354.3 391.4L355.2 388.3L356.8 387.6L360.7 389.1L363.3 392.1ZM249.0 394.6L251.0 393.8L249.2 391.8L248.0 393.8ZM441.0 398.1L441.8 398.0L441.6 398.8L438.5 402.0L439.9 404.3L438.7 404.5L437.3 401.2L440.2 394.5L437.5 395.6L437.2 397.3L434.4 398.3L431.1 396.6L427.9 396.5L421.9 400.5L417.5 404.3L413.2 405.5L411.5 406.7L410.0 408.9L413.2 412.2L415.0 411.0L416.1 411.4L417.8 410.0L419.3 409.9L420.1 411.0L423.0 412.2L427.1 415.2L432.1 415.6L434.3 416.9L435.2 415.4L439.5 415.4L442.0 414.2L442.8 409.7L444.3 407.2L445.6 407.0L450.1 412.0L447.4 410.4L446.0 410.7L446.5 412.7L447.7 412.0L451.2 413.7L453.5 412.0L457.6 415.2L461.4 413.6L464.0 411.0L463.6 409.5L462.3 409.5L464.5 406.3L463.0 405.0L461.9 402.8L458.1 401.0L456.8 401.5L453.6 400.8L451.8 399.5L449.4 398.8L447.2 396.5L446.0 392.6L448.2 391.9L447.7 390.9L445.1 390.6L441.4 395.6L440.4 395.8ZM156.3 400.5L157.6 401.7L159.9 398.5L159.8 394.1L158.4 393.4L156.7 394.8ZM439.8 400.5L441.4 398.6L440.2 398.1L438.4 400.3ZM372.9 402.2L375.2 404.3L379.5 403.8L378.7 403.3L378.4 400.3L376.4 399.8L373.2 400.3ZM397.3 405.8L397.3 403.2L396.0 402.5L396.0 404.3ZM156.1 405.0L154.7 404.0L154.4 408.4L156.6 408.2ZM341.0 411.0L338.1 409.2L335.2 408.7L333.4 409.4L332.9 410.5L333.6 413.1L332.6 414.4L330.8 414.2L330.5 415.2L333.4 416.4L332.6 417.7L331.6 416.7L331.4 415.7L330.4 415.2L329.4 414.2L323.6 416.4L319.5 417.2L316.2 414.1L311.4 412.4L309.4 410.7L306.7 413.2L302.6 414.7L301.1 414.6L300.0 412.9L292.8 415.1L289.8 414.9L289.2 413.6L285.9 412.5L281.4 414.7L276.3 415.7L271.1 411.7L270.8 412.9L265.8 412.4L260.8 413.2L259.6 410.7L255.7 408.4L255.3 406.3L254.2 404.8L251.2 403.7L249.0 403.5L244.8 406.7L244.1 407.9L244.0 411.9L245.4 412.0L245.8 413.6L243.8 415.1L237.6 417.6L234.7 419.8L230.7 420.4L229.2 421.8L227.7 421.6L226.0 420.3L225.7 419.1L226.3 417.6L224.9 416.4L223.7 417.6L225.1 420.3L225.5 420.1L228.0 422.4L226.9 425.1L221.1 428.8L218.2 429.5L217.4 430.3L216.1 430.3L212.1 432.3L207.5 435.7L205.4 438.0L200.8 439.9L195.3 441.9L192.0 441.9L191.5 442.7L188.4 443.7L178.2 444.4L175.3 443.9L171.5 442.4L169.8 444.7L167.4 443.9L165.3 444.0L162.2 442.5L160.7 440.5L154.7 440.7L150.9 440.0L149.5 438.0L147.4 437.7L145.6 438.5L144.7 439.9L145.0 441.9L143.7 442.4L130.0 439.9L125.4 436.3L122.5 431.8L122.1 428.1L123.1 423.3L122.1 420.4L121.8 417.2L120.2 414.2L119.5 410.0L120.2 408.9L120.1 406.2L121.6 404.2L120.8 400.8L122.2 398.5L121.2 395.8L122.2 392.3L121.0 390.3L116.6 387.9L112.2 394.0L111.8 396.1L112.8 400.0L111.7 401.2L110.3 401.5L108.3 400.5L107.6 394.5L104.5 388.6L105.0 387.2L103.5 385.1L103.3 383.1L101.9 382.2L103.0 386.7L104.1 387.9L104.7 390.1L104.4 392.1L105.3 394.0L103.8 398.8L101.0 402.2L99.5 402.5L99.2 394.6L98.3 392.8L98.3 388.9L99.0 387.9L98.7 385.4L99.5 383.1L98.4 382.2L98.7 380.4L97.2 377.2L95.2 376.2L94.3 374.0L92.6 374.2L91.1 375.2L91.2 376.4L92.6 376.7L93.2 378.5L92.5 380.0L93.7 388.3L94.5 389.3L93.4 391.3L93.7 392.9L92.3 394.0L92.3 415.6L143.9 482.4L247.0 619.5L415.3 640.8L646.5 672.3L656.7 659.9L658.3 659.5L660.6 644.6L659.9 640.4L660.4 639.1L659.0 634.6L659.9 633.0L660.2 630.4L659.9 627.4L659.0 626.2L658.4 620.1L659.2 617.3L659.2 603.2L661.0 600.7L660.2 596.5L661.2 594.3L661.3 590.2L664.2 585.0L668.9 578.6L687.9 541.7L690.2 543.4L692.4 540.4L693.4 538.4L694.9 530.5L703.0 517.4L706.9 513.6L708.6 509.6L713.5 503.5L714.6 501.0L714.0 485.3L712.4 482.9L708.3 479.4L708.8 476.7L708.2 470.5L708.5 463.3L707.1 458.5L703.1 453.3L702.7 449.9L700.8 447.7L702.5 445.4L714.7 439.5L716.6 438.0L724.0 434.0L739.3 427.5L741.3 427.5L743.6 428.5L747.2 427.8L750.3 433.0L755.3 435.0L756.7 433.8L758.7 433.5L766.0 429.3L775.0 427.0L784.0 426.0L783.5 421.9L780.5 415.9L777.4 412.4L775.1 408.2L776.5 406.2L775.0 403.7L774.8 401.0L773.6 400.8L774.2 399.3L761.1 400.5L755.3 403.0L746.5 397.1L744.8 397.6L742.6 397.1L743.7 392.6L745.1 392.4L748.7 389.4L751.2 384.1L755.3 381.2L755.5 367.1L754.4 367.1L753.2 361.9L747.7 354.1L744.6 346.5L744.9 339.2L752.6 331.8L749.1 328.1L755.8 322.2L754.5 316.5L755.0 303.6L753.5 301.6L740.5 308.2L724.3 314.2L721.9 314.2L719.1 315.0L714.1 314.4L704.5 314.4L703.3 325.6L697.8 327.9L693.7 328.8L687.0 329.1L677.0 328.4L671.1 330.3L664.4 327.9L656.7 324.2L647.3 313.0L628.7 288.6L626.4 287.1L607.9 281.2L603.8 283.4L595.9 290.2L593.6 290.7L590.8 292.2L588.1 292.7L589.1 295.6L590.7 296.3L590.2 297.6L591.7 300.0L589.0 302.6L588.2 304.3L585.5 305.3L586.4 302.8L585.5 301.6L585.8 298.9L587.9 293.9L585.5 293.6L584.3 297.1L585.5 300.6L581.7 299.1L580.3 297.6L579.4 298.4L576.9 303.5L573.4 307.5L575.6 309.0L573.6 310.8L572.2 310.7L569.6 312.5L572.7 314.0L572.8 316.4L571.1 318.4L572.7 318.7L572.1 321.4L575.6 322.7L575.3 324.8L572.7 325.4L571.0 328.1L568.4 330.4L568.2 332.1L569.9 334.8L569.8 337.0L567.8 342.2L565.0 343.7L565.6 344.5L565.0 346.7L563.2 348.4L566.7 349.4L567.8 350.6L568.1 353.1L567.2 354.6L564.3 355.7L564.7 360.1L558.5 361.6L557.4 362.5L555.7 362.1L550.1 364.0L550.2 364.6L545.8 364.5L544.9 365.1L545.5 368.1L544.9 370.0L545.8 371.3L547.6 371.3L547.6 370.2L549.6 370.2L549.8 371.7L542.0 371.8L541.8 375.0L541.1 375.0L539.2 382.2L540.5 383.7L545.3 383.6L545.0 385.4L538.9 385.4L537.0 388.1L533.8 390.9L528.9 393.3L519.4 395.8L514.4 395.6L509.6 396.5L508.9 398.1L508.0 397.5L506.1 398.0L502.0 396.1L499.0 393.3L495.1 388.8L494.7 386.7L492.1 384.1L492.4 381.4L491.5 381.2L489.3 382.2L485.2 385.7L482.8 387.1L483.9 388.1L484.5 390.4L487.1 392.9L489.8 394.1L488.7 395.1L487.2 394.0L485.4 393.8L484.0 396.0L486.1 398.0L489.3 398.0L490.4 398.8L488.7 400.5L486.9 401.0L483.1 398.1L480.7 398.1L480.0 399.3L482.5 401.2L482.3 402.5L479.0 401.2L479.1 402.7L480.5 403.5L481.1 405.7L480.2 406.2L479.7 403.3L477.8 403.8L476.2 402.7L475.0 403.7L473.5 403.2L471.3 404.8L472.0 406.5L473.0 407.4L476.1 407.9L477.3 409.4L479.3 409.2L481.6 406.9L484.2 406.0L485.2 403.3L486.0 404.7L487.7 404.3L489.0 403.3L487.1 401.0L489.3 400.3L491.6 401.7L491.8 403.8L495.9 403.7L496.2 405.2L493.3 406.2L492.1 407.5L490.4 407.7L488.4 410.7L482.8 412.4L481.0 411.5L480.5 412.9L479.0 413.6L477.8 412.5L478.1 411.4L473.6 410.2L473.3 410.9L475.8 412.4L477.9 414.7L475.8 415.7L473.5 414.7L463.7 418.7L461.3 419.3L462.3 423.8L443.1 427.3L441.4 426.1L437.9 427.0L438.1 428.8L435.6 427.8L431.4 427.3L429.1 428.0L426.2 427.5L423.0 426.0L422.5 427.0L416.4 429.3L408.5 430.1L402.8 429.3L401.8 427.0L396.7 422.6L389.9 419.6L386.4 419.9L385.1 417.2L382.1 415.7L381.0 415.9L377.0 418.6L372.6 418.7L370.2 418.2L368.2 419.9L366.4 420.3L362.9 418.2L362.7 420.4L360.9 421.8L358.3 418.6L357.1 415.2L355.7 414.1L353.2 415.4L353.4 417.6L354.9 418.2L356.0 420.4L350.2 420.1L346.7 415.9L345.6 415.7L342.3 417.4L341.6 418.2L338.3 418.9L337.4 418.7L334.6 416.9L337.8 418.7L341.2 418.2L342.3 417.2L345.9 415.4L344.1 413.1L343.9 412.0ZM505.4 223.9L503.1 222.5L500.5 223.7L499.9 225.7L500.3 227.4L501.3 228.4L505.2 228.9L506.0 227.6ZM539.6 350.6L541.2 350.2L540.2 348.0L541.2 347.0L540.0 343.7L540.5 341.3L539.6 340.8L536.2 343.9L530.7 345.7L533.4 348.4L534.4 347.9L536.2 348.4ZM530.2 351.9L531.8 352.6L532.1 350.9L530.5 350.2ZM522.0 354.1L525.1 351.4L524.1 348.9L522.3 350.6L520.5 354.6ZM535.1 353.4L532.5 351.6L531.8 352.6L530.2 352.2L530.1 353.6L533.9 356.3L535.3 354.7ZM514.4 356.8L514.8 356.1L515.6 355.6L514.5 356.3ZM522.0 360.3L526.1 363.6L531.0 365.5L533.6 365.0L534.4 366.6L541.7 369.5L544.4 368.1L545.0 367.1L544.3 364.5L542.1 363.0L541.7 361.8L537.1 360.8L535.1 361.3L532.7 360.3L531.6 358.4L533.1 356.8L529.6 354.1L530.1 348.9L528.1 347.0L529.2 345.5L528.1 344.5L525.8 345.4L526.0 346.7L525.1 348.7L526.6 350.1L526.1 351.2L523.5 353.2L522.8 355.2L519.7 357.6L519.3 356.8L519.9 355.2L518.2 354.2L517.4 355.6L519.1 356.9L515.9 357.8L515.7 358.6L517.1 360.1ZM534.5 357.1L533.0 357.3L533.6 360.6L535.3 361.1L538.6 359.8ZM513.5 359.6L514.1 361.1L515.6 360.1L514.4 358.1ZM534.1 368.0L525.8 365.0L521.9 361.8L519.4 361.6L520.0 365.6L522.2 366.0L528.3 368.8L530.9 369.5ZM510.9 376.5L507.5 372.8L506.7 369.7L508.7 368.1L508.6 366.1L506.3 367.1L503.7 370.2L500.0 371.8L498.8 373.5L499.0 374.7L500.6 372.8L504.6 373.8L509.3 377.0ZM528.7 371.5L526.7 372.8L527.8 373.5L529.3 372.8ZM513.9 371.3L515.0 372.7L515.1 374.2L513.8 377.9L515.0 378.7L517.6 383.9L519.7 381.2L520.8 378.5L523.7 376.7L516.7 369.5L514.5 369.3ZM511.3 385.1L510.3 384.7L508.1 382.6L505.5 378.2L502.5 376.9L499.9 379.0L497.0 380.0L495.0 382.1L494.5 384.1L496.4 385.7L497.6 385.6L499.4 386.4L502.2 391.6L504.3 393.1L505.8 393.1L507.5 390.1L508.7 389.6L512.7 391.4L514.1 390.9L514.5 389.6ZM532.5 387.4L534.5 386.6L534.2 385.4L530.4 386.2L529.0 384.4L528.4 385.1L529.6 386.7ZM439.9 389.9L445.9 388.3L445.6 387.8L441.1 388.9ZM519.9 395.3L522.8 393.8L521.7 392.1L520.0 391.6ZM484.3 409.2L485.2 408.0L482.9 407.4L481.9 408.0L482.0 409.5ZM444.0 411.4L446.9 410.0L446.6 409.0L445.4 408.7ZM447.5 421.8L446.2 422.1L446.3 423.8L447.8 423.6ZM570.1 301.3L573.0 301.5L571.1 301.3L569.8 299.5L572.5 297.1L571.9 296.4L568.4 299.3ZM570.1 310.3L570.2 311.2L573.4 310.0L572.2 309.3ZM569.0 321.2L569.3 323.7L571.0 324.2L571.3 321.7L570.8 320.9ZM571.1 327.4L571.6 325.9L569.6 325.3L569.0 326.1L569.8 327.4ZM554.2 332.3L554.2 328.8L552.4 328.6L551.1 331.0L549.6 332.1L547.9 331.8L546.9 332.8L549.0 332.8L551.0 333.6L552.7 332.3ZM564.0 333.0L567.0 333.0L568.1 332.3L568.2 330.8L565.8 330.6L565.9 331.8ZM555.9 339.8L549.5 338.3L551.0 340.0L553.6 341.3L554.5 340.7L558.0 341.8L559.1 340.0ZM552.5 345.5L552.2 344.2L550.5 344.2L549.2 346.2L550.2 347.0ZM544.7 343.9L542.4 344.7L543.7 346.7L545.8 347.5L546.4 350.7L548.4 353.4L550.2 353.7L546.7 345.7ZM558.5 350.2L553.9 349.2L554.7 350.6L556.3 350.7L558.0 351.7ZM554.0 353.6L551.6 352.2L550.1 352.4L551.1 354.6ZM562.9 348.9L560.2 350.4L558.6 350.2L558.2 351.7L559.5 353.6L562.3 354.7L562.4 356.1L561.1 358.3L561.2 359.1L564.3 358.1L564.0 357.6L564.3 355.6L567.2 354.4L567.9 353.2L567.6 350.7L566.6 349.5ZM536.3 354.9L537.4 356.9L538.8 355.6L537.3 354.2ZM540.5 357.9L542.8 360.8L543.5 359.3L541.7 358.4L542.9 357.4L542.0 354.2L535.1 351.9L535.6 353.7L539.1 354.6L538.8 356.8ZM551.0 356.4L549.2 356.4L548.1 355.6L546.0 355.4L545.7 356.3L545.8 356.9L549.3 358.8L556.6 361.3L557.4 359.8L555.9 358.3ZM558.2 359.6L560.9 358.8L559.5 357.3L558.0 358.9ZM552.8 361.8L551.0 359.9L548.4 359.6L546.7 358.8L547.5 361.4L543.2 361.8L543.8 363.0L546.4 363.3L546.6 364.3L548.9 364.5L549.8 363.6L552.8 362.6ZM537.7 373.5L540.5 374.0L540.9 372.8L540.5 370.3L534.2 368.1L531.0 369.5ZM539.6 378.0L538.3 377.4L537.4 378.2L537.1 380.0L538.6 380.7Z" />
                    <path className="abm-e abm-e1" d="M647.0 230.3L645.9 227.2L645.8 231.3ZM644.4 247.0L646.1 246.2L648.2 248.2L648.8 247.5L647.1 246.0L647.1 244.3L646.1 243.5L643.9 244.0L644.5 245.0L643.2 246.0ZM634.0 257.6L632.5 258.6L631.6 260.9L634.5 258.9ZM622.1 260.7L620.3 260.1L618.3 263.1L617.8 266.4L619.4 262.1ZM679.6 211.7L677.6 210.1L677.0 212.7L677.9 213.3L676.4 215.2L675.5 214.2L676.6 213.0L676.4 209.5L675.4 209.3L672.8 206.1L671.4 207.1L670.8 209.0L672.5 210.6L674.6 211.7L673.8 214.2L669.9 212.2L669.1 213.5L671.1 216.8L668.0 219.7L665.7 217.5L665.0 220.7L667.0 221.0L667.4 223.0L665.1 223.0L664.7 223.9L665.7 225.7L664.1 228.7L647.7 250.0L636.7 262.1L636.4 261.2L632.5 262.1L633.2 264.9L631.1 266.9L629.0 267.4L626.8 269.0L625.8 268.6L624.4 265.9L625.2 265.6L624.5 263.1L623.0 263.4L621.8 265.3L623.5 265.9L625.5 269.6L621.0 271.6L619.4 271.8L615.4 275.8L612.9 277.5L611.3 276.0L611.9 274.5L610.2 273.6L609.1 276.7L611.1 276.0L612.8 277.5L610.2 280.3L607.9 281.2L626.4 287.1L628.7 288.6L647.3 313.0L656.7 324.2L664.4 327.9L671.1 330.3L677.0 328.4L687.0 329.1L693.7 328.8L697.8 327.9L703.3 325.6L704.5 314.4L714.1 314.4L719.1 315.0L721.9 314.2L724.3 314.2L740.5 308.2L736.1 291.1L728.5 266.3L728.6 256.9L723.4 229.7L685.4 214.0L683.6 215.0L681.8 214.8L679.8 212.2L681.0 214.0L679.8 214.3ZM793.0 308.5L793.3 310.5L795.1 311.2L800.0 311.5L803.8 310.2L804.7 309.5L805.4 307.2L808.9 305.0L809.8 303.5L812.7 302.8L813.1 296.1L800.8 295.9L797.9 296.8Z" />
                    <path className="abm-e abm-e2" d="M821.1 160.7L822.9 161.9L825.0 160.5L822.8 158.2ZM825.8 211.8L828.6 211.0L828.9 213.7L830.5 215.0L831.1 214.0L835.7 213.2L836.3 213.8L840.0 211.8L840.9 210.0L840.6 207.8L838.8 205.6L837.9 206.3L836.2 204.8L836.0 202.1L837.1 201.8L838.3 197.7L838.6 195.7L838.2 193.9L837.4 193.9L834.7 196.4L832.1 199.6L829.5 201.3L825.0 202.8L822.9 204.8L822.0 209.1L823.7 209.6L824.1 210.6ZM683.3 210.1L684.1 207.1L683.3 204.3L680.7 209.0ZM813.8 221.9L819.7 218.5L820.6 216.2L818.8 215.0L819.1 214.2L817.7 212.5L813.4 213.0L812.1 216.5L812.7 220.2ZM824.4 222.5L824.7 220.2L824.1 217.7L822.3 218.0L821.5 219.0L822.3 219.9L822.3 222.7ZM684.2 204.6L684.1 205.8L685.9 209.3L683.4 210.8L682.7 212.0L681.5 209.5L679.8 212.2L681.8 214.8L683.6 215.0L685.4 214.0L723.4 229.7L728.6 256.9L728.5 266.3L736.1 291.1L740.5 308.2L753.5 301.6L752.4 300.3L752.0 281.2L758.1 271.8L767.4 271.8L775.1 264.8L777.0 265.3L773.3 259.2L773.6 256.4L772.9 252.2L777.0 242.8L778.4 241.5L776.8 238.5L773.6 235.4L774.4 231.1L778.8 228.9L780.0 222.9L779.3 220.4L777.7 217.5L776.5 216.5L775.3 213.7L776.1 211.2L778.7 209.0L781.6 200.6L778.0 198.6L776.1 198.8L775.1 201.3L775.1 205.5L772.6 210.0L770.1 206.3L766.8 206.0L766.3 207.0L767.4 209.1L768.0 212.5L767.4 214.7L757.9 218.5L753.2 218.4L751.3 217.7L749.8 216.3L749.2 213.0L748.1 211.3L747.4 206.8L746.2 204.1L740.4 200.4L737.9 198.2L735.8 194.4L733.6 194.6L730.1 193.6L723.0 190.5L720.2 188.7L719.5 187.0L711.7 182.5L706.5 176.8L705.9 178.0L704.5 178.6L704.2 180.7L702.5 183.3L701.0 184.2L698.9 188.5L701.3 190.0L708.8 189.2L718.4 193.1L721.6 193.6L723.3 194.6L723.4 195.6L718.1 202.3L717.5 202.8L703.7 204.6L701.9 204.3L696.6 201.3L691.2 197.4L686.2 201.4L686.0 202.8ZM805.5 260.9L808.3 263.3L811.3 271.0L811.3 272.5L808.9 275.0L808.3 276.3L808.7 280.5L813.1 283.0L820.8 283.9L821.7 282.7L821.8 280.5L824.4 280.7L828.1 282.0L832.1 281.0L832.7 278.0L835.6 278.0L835.9 277.2L831.9 270.6L835.0 270.6L836.2 269.8L839.8 269.1L839.1 261.2L838.3 259.4L837.7 254.2L827.5 251.7L825.5 252.4L827.8 257.4L827.8 260.9L829.3 262.1L829.0 267.1L827.8 269.0L822.9 270.3L820.9 269.8L818.8 268.5L814.1 262.1L811.5 260.4L809.8 257.1L806.9 256.7L804.9 257.4L804.6 258.4Z" />
                    <path className="abm-e abm-e3" d="M695.6 192.6L694.3 192.9L691.2 197.4L696.6 201.3L701.9 204.3L703.7 204.6L717.5 202.8L723.4 195.6L723.3 194.6L721.6 193.6L718.4 193.1L708.8 189.2L701.3 190.0L698.9 188.5ZM775.3 213.7L776.5 216.5L777.7 217.5L779.6 215.8L780.9 215.5L782.5 213.8L782.2 211.0L778.7 209.0L776.1 211.2ZM777.9 286.9L780.8 289.9L787.0 298.3L787.4 300.5L786.9 301.8L788.4 304.6L789.5 305.3L789.8 308.3L791.9 310.2L793.3 310.5L793.0 308.5L797.9 296.8L791.2 290.9L790.3 287.9L778.2 284.0Z" />
                    <path className="abm-e abm-e4" d="M722.8 159.2L721.1 160.0L719.0 161.9L722.2 162.1L723.7 161.2ZM724.3 163.2L726.0 162.1L725.1 160.2L723.4 161.9ZM719.8 167.3L721.7 167.8L721.1 165.1ZM715.5 171.3L715.0 172.8L716.2 174.0L717.5 171.4ZM733.8 159.0L729.1 162.2L729.1 163.4L726.2 165.7L726.9 168.4L725.3 169.3L724.9 170.4L727.8 171.3L727.5 172.4L725.4 172.9L723.6 174.8L722.5 175.0L720.5 176.6L719.9 175.5L722.4 174.8L721.9 173.8L716.7 175.1L713.8 174.8L712.6 173.6L713.7 167.9L713.3 166.2L715.0 166.1L715.9 165.1L714.6 163.9L712.3 165.4L706.5 176.8L711.7 182.5L719.5 187.0L720.2 188.7L723.0 190.5L730.1 193.6L733.6 194.6L735.8 194.4L737.9 198.2L740.4 200.4L746.2 204.1L747.4 206.8L748.1 211.3L749.2 213.0L749.8 216.3L751.3 217.7L753.2 218.4L757.9 218.5L767.4 214.7L768.0 212.5L767.4 209.1L766.3 207.0L766.8 206.0L770.1 206.3L767.4 202.3L764.0 199.6L761.4 198.6L761.0 197.7L764.9 193.7L764.8 192.4L756.2 184.3L755.5 182.2L755.3 179.3L755.9 174.5L755.6 171.9L754.5 169.4L746.2 163.6L744.8 160.0L741.0 157.2L739.7 155.0L734.3 157.7Z" />
                    <path className="abm-e abm-e5" d="M804.3 151.5L803.8 149.8L804.3 145.5L803.2 142.0L803.7 138.8L807.5 135.6L808.1 132.9L805.7 130.6L804.0 127.5L803.2 125.0L803.4 122.0L807.8 116.8L806.3 115.6L809.0 112.6L809.3 109.8L807.0 104.4L809.9 102.4L810.4 99.7L811.9 97.9L810.9 97.2L809.5 95.0L809.8 91.7L808.6 90.5L807.0 87.3L806.9 85.2L805.2 82.3L803.5 82.8L802.5 84.5L799.6 85.7L798.0 84.8L794.8 85.7L792.4 96.0L789.5 99.2L788.0 104.8L784.0 113.5L786.0 114.1L786.0 112.5L787.2 111.3L787.5 109.6L789.6 108.6L790.7 111.3L788.3 113.0L787.4 112.8L786.4 114.5L784.3 113.8L783.2 114.6L779.3 122.7L777.9 124.2L776.5 123.0L775.6 125.0L773.6 126.7L774.1 129.2L776.2 129.4L775.9 132.7L772.7 133.7L771.6 132.6L773.8 130.2L772.9 128.5L764.9 138.1L761.6 140.8L758.5 142.6L757.9 141.4L753.8 142.1L751.5 143.5L750.3 143.1L748.9 143.6L747.1 145.3L748.6 147.1L747.4 148.2L746.2 147.1L745.1 149.2L739.7 155.0L741.0 157.2L744.8 160.0L746.2 163.6L754.5 169.4L755.6 171.9L755.9 174.5L755.3 179.3L755.5 182.2L756.2 184.3L764.8 192.4L764.9 193.7L761.0 197.7L761.4 198.6L764.0 199.6L767.4 202.3L772.6 210.0L775.1 205.5L775.1 201.3L776.1 198.8L778.0 198.6L781.6 200.6L783.4 202.1L784.6 204.4L790.1 205.6L793.5 207.3L795.1 207.5L797.7 206.6L800.0 203.3L802.3 204.3L803.2 203.9L804.0 201.1L803.7 196.6L802.6 196.4L799.1 197.4L796.7 196.6L795.6 193.4L801.2 187.5L801.8 185.0L799.1 181.3L797.3 179.7L796.2 179.5L791.2 182.5L788.0 182.0L783.8 182.7L779.4 181.7L778.5 180.8L777.9 175.8L776.5 172.1L777.1 170.9L775.8 166.9L776.1 164.4L777.6 162.9L779.9 162.9L781.1 163.7L786.3 162.1L787.7 158.9L791.8 155.4L794.7 156.9L798.5 154.7L802.2 155.0L804.1 154.3L805.8 152.5ZM740.7 148.8L741.6 147.8L740.2 146.6L739.3 147.8ZM774.4 231.1L773.6 235.4L776.8 238.5L778.4 241.5L777.0 242.8L772.9 252.2L773.6 256.4L773.3 259.2L777.0 265.3L782.5 266.8L786.0 270.3L788.4 271.3L788.0 274.8L790.6 274.5L787.8 281.7L788.0 285.4L790.3 287.9L791.2 290.9L797.9 296.8L800.8 295.9L813.1 296.1L813.4 291.6L821.8 289.9L823.1 288.9L823.8 287.2L823.5 285.9L820.8 283.9L813.1 283.0L808.7 280.5L808.3 276.3L808.9 275.0L811.3 272.5L811.3 271.0L808.3 263.3L805.5 260.9L804.6 258.4L804.9 257.4L806.9 256.7L806.4 254.4L805.2 252.0L805.1 248.8L806.6 243.8L807.3 235.4L805.7 227.9L813.1 227.7L814.5 224.7L814.1 224.4L813.8 221.9L812.7 220.2L812.1 216.5L813.4 213.0L811.6 212.0L812.1 209.8L806.4 208.3L804.4 208.5L801.7 211.0L800.3 211.5L800.9 213.3L803.1 212.8L804.4 213.2L805.2 214.7L809.0 214.8L809.5 215.3L807.8 218.0L802.9 219.5L802.6 220.9L803.5 224.7L802.9 225.9L801.7 226.1L800.6 228.4L798.0 229.4L794.7 228.4L793.5 227.1L791.0 227.4L789.5 228.7L787.5 228.6L784.8 227.1L779.1 227.2L778.8 228.9Z" />
                    <path className="abm-e abm-e6" d="M804.1 154.3L802.2 155.0L798.5 154.7L794.7 156.9L791.8 155.4L787.7 158.9L786.3 162.1L781.1 163.7L779.9 162.9L777.6 162.9L776.1 164.4L775.8 166.9L777.1 170.9L776.5 172.1L777.9 175.8L778.5 180.8L779.4 181.7L783.8 182.7L788.0 182.0L791.2 182.5L796.2 179.5L797.3 179.7L799.1 181.3L801.8 185.0L801.2 187.5L795.6 193.4L796.7 196.6L799.1 197.4L802.6 196.4L803.7 196.6L804.0 201.1L803.2 203.9L802.3 204.3L800.0 203.3L797.7 206.6L795.1 207.5L793.5 207.3L790.1 205.6L784.6 204.4L783.4 202.1L781.6 200.6L778.7 209.0L782.2 211.0L782.5 213.8L780.9 215.5L779.6 215.8L777.7 217.5L780.0 222.9L779.1 227.2L784.8 227.1L787.5 228.6L789.5 228.7L791.0 227.4L793.5 227.1L794.7 228.4L798.0 229.4L800.6 228.4L801.7 226.1L802.9 225.9L803.5 224.7L802.6 220.9L802.9 219.5L807.8 218.0L809.5 215.3L809.0 214.8L805.2 214.7L804.4 213.2L803.1 212.8L800.9 213.3L800.3 211.5L801.7 211.0L804.4 208.5L806.4 208.3L812.1 209.8L811.6 212.0L813.4 213.0L817.7 212.5L818.6 211.2L821.5 209.8L822.9 204.8L825.0 202.8L829.5 201.3L832.1 199.6L834.7 196.4L837.4 193.9L838.2 193.9L837.4 190.5L838.2 186.7L837.6 182.3L839.2 175.6L836.8 171.3L836.5 168.4L836.9 163.9L834.0 162.2L833.3 162.6L829.8 161.1L828.4 160.9L826.7 161.7L825.0 160.5L820.9 162.6L815.0 160.7L812.8 160.9L812.2 159.5L812.2 157.0L811.2 154.7L809.9 153.5L805.8 152.5ZM813.1 227.7L805.7 227.9L807.3 235.4L806.6 243.8L805.1 248.8L805.2 252.0L806.4 254.4L806.9 256.7L809.8 257.1L811.5 260.4L814.1 262.1L818.8 268.5L820.9 269.8L817.6 273.8L816.8 276.3L817.1 277.3L819.1 279.2L821.8 280.5L821.7 282.7L820.8 283.9L823.5 285.9L823.8 287.2L823.1 288.9L825.0 287.2L825.2 285.7L829.0 285.7L830.7 283.7L832.2 283.2L835.9 277.2L831.9 270.6L825.2 272.1L825.0 270.0L827.8 269.0L829.0 267.1L829.3 262.1L827.8 260.9L827.8 257.4L825.5 252.4L827.5 251.7L837.7 254.2L837.1 243.3L837.4 231.6L838.5 229.6L839.2 224.2L838.3 223.9L840.0 211.8L836.3 213.8L835.1 220.5L830.8 222.9L828.1 223.4L824.1 226.1L819.5 225.6L817.9 226.1L815.0 224.4Z" />
                  </g>
                  {" "}
                  <path className="abm-out" pathLength="1" d="M91.1 375.2L91.2 376.4L92.6 376.8L93.2 378.4L92.5 380.0L94.3 389.3L93.4 391.3L93.6 392.9L92.3 394.0L92.3 415.6L143.9 482.4L247.0 619.5L415.3 640.8L646.5 672.3L656.6 660.0L658.3 659.5L660.6 644.6L660.0 640.5L660.4 639.1L659.1 634.7L660.2 630.4L659.9 627.4L659.0 626.1L658.4 620.2L659.2 617.3L659.2 603.3L661.0 600.7L660.3 596.6L661.2 594.3L661.3 590.1L669.0 578.6L687.6 542.3L688.3 542.1L690.2 543.4L692.4 540.4L694.9 530.5L702.9 517.5L706.9 513.6L708.6 509.6L713.5 503.5L714.6 501.0L714.0 485.3L712.4 482.9L708.4 479.3L708.5 463.3L707.1 458.5L703.2 453.4L702.7 449.9L701.1 447.4L702.6 445.4L714.7 439.5L724.0 434.0L739.3 427.5L741.3 427.5L743.6 428.5L747.2 427.9L750.3 433.0L755.3 435.0L766.0 429.3L775.0 427.0L784.0 426.0L783.5 421.9L780.5 415.9L777.4 412.4L775.3 408.5L776.5 406.2L775.0 403.7L774.8 401.0L773.9 400.5L774.2 399.3L761.1 400.5L755.3 402.9L746.5 397.1L744.7 397.6L742.7 396.8L743.7 392.8L745.1 392.4L748.7 389.4L751.2 384.1L755.3 381.2L755.5 367.1L754.3 366.8L753.2 361.9L747.7 354.1L744.6 346.5L745.0 339.1L752.6 331.8L749.4 327.9L755.8 322.2L754.5 316.5L755.0 303.6L752.4 300.1L752.0 281.3L758.1 271.9L767.4 271.8L775.2 264.8L782.5 266.8L786.0 270.3L788.3 271.4L788.0 274.8L790.2 275.0L787.8 281.7L788.0 285.4L788.9 286.8L788.2 287.2L778.2 284.0L777.9 286.9L787.0 298.2L786.9 301.8L789.5 305.4L789.8 308.3L791.9 310.2L795.1 311.2L800.0 311.5L803.8 310.2L804.7 309.5L805.5 307.1L808.9 305.0L809.9 303.5L812.7 302.8L813.6 291.6L821.8 289.9L825.0 287.2L825.4 285.8L829.0 285.7L830.7 283.8L832.2 283.2L834.2 280.5L835.9 277.2L832.4 270.9L839.8 269.1L837.7 254.2L837.1 243.3L837.4 231.7L838.5 229.6L839.2 224.2L838.4 223.4L840.0 211.9L840.9 210.0L840.6 207.8L838.8 205.6L837.6 206.1L836.2 204.5L836.1 202.4L837.1 201.8L838.6 195.8L837.4 190.6L838.2 186.7L837.6 182.3L839.2 175.6L836.8 171.2L836.9 163.9L834.0 162.2L833.1 162.5L829.8 161.1L826.5 161.6L822.8 158.2L821.1 160.7L822.1 161.9L821.0 162.5L815.0 160.7L813.0 160.8L811.2 154.7L809.9 153.5L805.9 152.5L804.3 151.4L804.3 145.5L803.2 141.9L803.7 138.9L807.5 135.6L808.1 132.9L805.7 130.5L804.0 127.5L803.2 125.0L803.4 122.2L807.8 116.8L806.5 115.4L809.0 112.6L809.3 109.8L807.2 104.5L809.9 102.4L810.4 99.8L811.9 97.9L809.5 95.1L809.8 91.7L808.5 90.4L807.0 87.3L806.9 85.2L805.2 82.3L799.8 85.6L798.0 84.8L794.8 85.7L792.4 96.0L789.5 99.2L785.8 110.1L781.1 119.5L778.2 123.8L776.5 123.0L775.6 125.0L773.6 126.7L773.8 128.5L772.9 128.5L764.9 138.1L759.0 142.3L757.9 141.5L748.9 143.6L747.1 145.3L748.2 147.5L747.3 148.0L746.2 147.1L739.7 155.0L734.3 157.7L733.7 159.1L729.1 162.2L728.9 163.5L726.2 165.7L726.8 168.2L725.3 169.3L724.9 170.4L727.4 171.2L727.6 172.1L725.4 172.9L723.6 174.8L722.5 174.8L721.9 173.8L716.7 175.1L713.7 174.7L712.6 173.4L713.5 166.7L715.9 165.1L714.6 163.9L712.3 165.4L706.0 177.8L704.5 178.6L704.2 180.7L702.6 183.2L701.0 184.2L698.8 188.6L695.7 192.4L694.3 192.9L691.3 197.4L686.2 201.4L686.0 202.8L684.2 204.6L683.3 204.3L680.7 209.0L681.3 209.7L680.2 211.4L677.6 210.1L676.7 210.5L676.4 209.5L675.3 209.2L672.8 206.1L671.4 207.1L670.8 209.0L674.4 211.7L673.9 213.7L671.6 213.4L669.9 212.2L669.1 213.5L670.9 217.0L668.1 219.5L665.7 217.5L665.0 220.7L666.8 221.1L667.3 222.4L665.1 223.0L664.7 223.9L665.6 226.0L649.7 247.6L649.0 247.7L647.3 246.1L647.1 244.3L646.1 243.5L643.9 244.0L644.3 245.0L643.2 246.0L644.4 247.0L646.3 246.4L648.6 249.0L637.4 261.4L632.5 262.1L633.0 265.1L631.1 266.9L626.8 268.9L625.7 268.5L624.7 266.5L625.2 265.6L624.5 263.1L623.0 263.4L621.8 265.3L623.5 266.1L625.0 269.8L619.4 271.8L613.1 277.3L611.4 276.1L611.9 274.5L610.2 273.6L609.1 276.7L611.1 276.1L612.5 277.5L610.2 280.3L603.8 283.4L595.8 290.2L588.1 292.7L587.8 293.8L585.5 293.6L584.3 297.1L584.8 300.1L581.7 299.1L580.3 297.6L579.4 298.4L577.0 303.4L573.4 307.5L575.0 308.7L575.1 309.4L574.0 310.3L572.2 309.3L570.1 310.3L570.4 311.7L569.6 312.5L572.6 314.2L572.8 316.4L571.1 318.4L572.5 319.0L572.0 321.4L575.4 322.8L575.3 324.5L572.0 326.0L569.6 325.3L569.0 326.1L570.6 328.4L568.1 330.7L565.8 330.6L565.8 331.8L564.0 333.0L568.3 332.4L569.8 334.7L569.7 337.0L567.8 342.0L565.0 343.7L565.6 344.7L564.9 346.8L560.3 350.3L553.9 349.2L554.7 350.6L556.5 350.8L559.5 353.6L562.2 354.8L562.4 356.1L561.2 358.1L559.5 357.3L557.3 359.5L555.9 358.3L551.0 356.4L546.0 355.4L545.8 356.9L547.8 358.5L546.7 358.8L547.1 361.4L543.2 361.8L543.7 363.2L546.4 363.6L546.3 364.3L544.6 364.9L541.7 361.8L537.9 361.0L537.7 360.3L538.6 359.8L534.0 356.5L535.4 354.1L536.2 353.9L537.4 356.9L538.6 356.5L542.8 360.8L543.5 359.3L542.2 358.4L542.9 357.4L542.0 354.2L535.1 351.9L534.4 352.9L530.5 350.2L528.4 347.2L529.2 345.5L528.1 344.5L525.8 345.4L525.9 346.8L524.9 348.9L526.4 350.0L526.0 351.3L525.0 351.3L524.1 348.9L522.3 350.6L520.5 354.6L522.6 353.9L522.7 355.3L519.8 357.2L519.3 356.7L519.9 355.2L518.2 354.2L517.4 355.6L518.2 357.0L515.9 357.8L515.4 359.0L514.4 358.1L513.5 359.6L514.1 361.1L516.1 359.4L517.1 360.1L521.9 360.3L526.1 363.6L531.0 365.5L533.5 365.1L534.4 366.6L541.7 369.5L545.1 368.2L545.3 371.5L542.0 371.8L541.2 372.6L540.5 370.3L525.9 365.0L521.9 361.8L519.4 361.6L520.0 365.6L531.1 369.5L537.7 373.5L540.5 374.0L541.0 373.0L541.7 373.1L541.9 374.6L541.1 375.0L540.3 377.8L538.3 377.4L537.4 378.2L537.1 380.0L539.3 380.9L539.2 382.2L540.5 383.7L545.0 383.7L545.0 385.2L538.9 385.4L533.8 390.9L528.9 393.3L523.2 394.8L521.7 392.1L520.0 391.6L519.5 395.7L514.4 395.6L509.6 396.5L508.8 397.8L506.2 397.9L502.0 396.1L498.9 393.3L495.2 388.8L494.7 386.7L492.2 384.2L492.4 381.4L491.5 381.2L482.8 387.1L483.9 388.1L484.5 390.4L487.1 393.2L486.7 393.9L485.4 393.8L484.0 396.0L486.1 398.0L489.4 398.0L489.9 399.2L488.7 400.5L486.9 400.9L483.1 398.1L480.7 398.1L480.0 399.3L482.3 401.1L482.2 402.1L479.0 401.2L478.9 403.5L477.7 403.7L476.2 402.7L475.0 403.6L473.5 403.2L471.3 404.8L473.0 407.3L476.0 407.9L477.3 409.4L479.3 409.2L481.3 407.4L482.0 409.5L484.3 409.2L485.2 408.0L483.1 407.4L482.9 406.6L484.2 406.0L485.0 404.2L487.7 404.3L489.0 403.3L487.6 401.3L489.3 400.4L491.5 401.7L491.8 403.8L495.6 403.7L496.0 405.2L493.3 406.2L492.0 407.5L490.4 407.7L488.4 410.7L483.0 412.4L481.0 411.5L480.5 412.8L479.2 413.4L477.9 412.6L478.1 411.4L473.6 410.2L473.3 410.9L475.8 412.4L477.4 414.9L475.7 415.7L473.5 414.7L461.3 419.3L462.2 423.2L461.8 423.9L443.3 427.3L441.4 426.1L437.9 427.0L437.5 428.5L431.4 427.3L429.0 427.9L426.3 427.5L423.0 426.0L422.4 427.0L416.5 429.3L408.5 430.1L402.9 429.3L401.8 427.0L396.7 422.6L389.9 419.6L386.4 419.8L385.1 417.2L382.1 415.7L377.0 418.6L370.2 418.2L368.2 419.9L366.5 420.2L362.9 418.2L362.6 420.4L360.9 421.5L358.3 418.6L357.1 415.2L355.7 414.1L353.2 415.4L353.4 417.6L355.0 418.3L355.5 420.2L350.3 420.1L346.0 415.7L343.9 412.0L338.1 409.2L335.2 408.7L333.4 409.4L332.9 410.5L333.5 413.0L332.6 414.3L328.1 414.4L323.6 416.4L319.8 417.2L316.2 414.1L311.5 412.4L309.4 410.7L306.7 413.2L302.6 414.7L301.1 414.5L300.0 412.9L292.9 415.0L290.1 414.9L289.2 413.6L285.9 412.5L281.3 414.7L276.4 415.7L271.1 411.7L270.4 412.9L265.8 412.4L260.9 413.1L259.5 410.7L255.8 408.3L254.2 404.8L249.0 403.5L244.8 406.7L244.1 407.9L244.0 411.9L245.3 412.1L245.7 413.3L243.9 415.0L237.6 417.6L234.6 419.7L230.7 420.4L229.0 421.7L227.6 421.6L226.0 420.3L226.3 417.6L224.9 416.4L223.7 417.6L225.1 420.3L227.8 422.5L226.8 425.2L221.1 428.8L212.1 432.3L205.4 438.0L200.8 439.9L195.3 441.9L192.0 441.9L191.4 442.7L188.4 443.7L178.2 444.4L171.5 442.4L169.6 444.6L165.1 444.0L162.2 442.5L160.7 440.5L154.8 440.7L151.1 440.0L149.5 438.0L147.4 437.7L145.6 438.5L144.7 439.9L144.8 441.8L143.6 442.3L130.0 439.8L125.4 436.3L122.6 431.8L122.1 428.1L123.1 423.3L119.5 410.2L120.2 408.9L120.1 406.2L121.6 404.2L120.9 400.8L122.2 398.5L121.2 395.8L122.2 392.3L121.0 390.3L116.6 387.9L112.2 394.0L111.8 396.1L112.7 400.0L111.7 401.1L110.2 401.4L108.3 400.3L107.6 394.5L104.6 388.7L105.0 387.2L103.5 385.1L103.3 383.1L101.9 382.2L103.0 386.7L104.1 388.1L104.4 392.1L105.3 394.1L103.7 398.8L101.1 402.1L99.9 402.3L99.2 394.6L98.3 392.7L98.3 389.1L99.0 387.9L98.7 385.4L99.5 383.1L98.5 382.2L98.7 380.4L97.2 377.2L95.2 376.1L94.3 374.0Z" />
                  <path className="abm-isl" d="M817.8 226.0L814.1 224.2L813.9 221.9L819.7 218.5L820.6 216.2L819.0 215.1L817.9 212.2L822.0 209.3L823.6 209.6L825.8 211.8L828.4 211.3L828.9 213.7L830.5 215.0L831.4 214.0L835.5 213.2L836.2 213.7L835.1 220.4L830.9 222.8L828.1 223.4L824.0 226.0ZM786.0 113.0L787.6 109.6L789.8 109.0L790.4 111.5L786.6 113.6ZM771.9 132.4L774.1 129.2L775.9 129.5L775.8 132.5L772.7 133.6ZM684.3 210.3L683.4 209.7L684.5 207.3L685.7 209.1ZM682.1 210.8L682.5 209.9L683.4 210.5L682.9 211.4ZM676.6 213.0L677.7 213.5L676.3 214.9L675.7 214.1ZM586.4 302.8L585.5 301.6L585.8 299.0L588.3 294.2L590.5 296.3L590.2 297.6L591.6 300.0L588.0 304.4L586.1 304.8ZM556.5 362.1L557.7 359.6L563.9 358.2L564.6 358.6L564.3 360.2L557.4 362.4ZM553.5 362.8L551.8 360.7L552.1 359.9L556.2 361.5ZM548.2 371.5L547.9 370.3L549.5 370.4L549.5 371.5ZM533.3 359.0L532.4 359.7L531.8 358.2L532.9 357.8ZM488.2 394.7L488.2 393.8L489.2 393.9L489.1 394.8ZM410.0 408.9L413.2 412.2L419.1 409.9L427.1 415.2L432.1 415.6L434.3 416.9L435.3 415.4L439.5 415.4L442.0 414.2L442.9 409.6L444.3 407.3L445.3 407.1L446.4 408.3L445.4 408.7L444.0 411.4L445.8 410.8L446.5 412.7L447.9 412.1L451.2 413.7L453.6 412.2L457.6 415.2L461.4 413.6L464.0 411.0L462.9 408.9L464.5 406.3L461.9 402.8L458.1 401.0L456.8 401.5L453.7 400.8L449.3 398.8L446.5 394.9L446.1 392.8L448.1 391.9L447.7 390.9L445.1 390.6L441.1 395.6L440.2 395.5L440.2 394.5L437.5 395.6L437.1 397.2L435.9 397.8L434.4 398.3L431.1 396.6L427.9 396.5L417.5 404.3L413.2 405.5ZM439.9 398.5L438.9 398.1L440.1 396.3L440.8 397.6ZM438.4 400.3L439.3 401.1L438.0 402.1L437.4 401.1ZM242.6 385.2L248.1 392.9L248.0 393.8L249.0 394.6L251.0 393.8L250.1 392.2L251.5 390.1L255.7 386.9L257.9 380.4L254.7 374.0L251.8 373.5L246.7 375.0L244.8 376.4L243.8 378.0ZM494.5 384.1L496.4 385.7L499.4 386.4L502.2 391.6L504.3 393.1L505.8 393.1L507.5 390.2L508.5 389.7L512.7 391.4L514.1 390.9L514.5 389.6L511.3 385.1L508.1 382.6L505.5 378.2L502.5 376.9L499.9 379.0L497.0 380.0L495.0 382.1ZM347.7 388.9L350.1 389.6L351.0 391.3L354.3 391.4L355.2 388.4L356.8 387.7L360.7 389.1L363.3 392.1L364.5 391.9L363.9 389.7L365.1 385.9L365.0 383.4L359.3 383.7L354.9 384.9L349.3 387.2ZM200.2 350.1L201.6 353.6L203.8 354.9L204.9 357.2L204.6 364.6L205.4 365.3L205.9 357.5L208.2 352.9L209.7 352.6L208.4 346.5L204.9 344.5L204.0 344.9ZM513.8 377.9L515.0 378.8L517.6 383.9L520.8 378.6L523.7 376.7L516.7 369.5L514.5 369.3L513.9 371.3L515.1 374.2ZM530.7 345.7L533.4 348.4L534.4 347.9L536.2 348.4L539.6 350.6L541.2 350.2L540.3 348.2L541.2 347.0L540.0 343.7L540.5 341.3L539.6 340.8L536.1 343.9ZM498.8 373.5L499.0 374.7L500.9 372.9L504.6 373.9L509.3 377.0L510.9 376.5L507.5 372.8L506.8 370.0L508.7 368.1L508.6 366.1L506.3 367.1L503.6 370.2L500.0 371.8ZM542.5 344.7L543.7 346.7L545.7 347.6L546.4 350.7L548.4 353.4L550.6 353.8L551.1 354.6L554.0 353.6L551.6 352.2L549.5 352.2L546.7 345.7L544.7 343.9ZM499.9 225.7L501.3 228.4L505.2 228.9L506.0 227.6L505.4 223.9L503.1 222.5L500.5 223.7ZM156.3 400.5L157.6 401.7L159.9 398.5L159.8 394.1L158.4 393.4L156.7 394.8ZM372.9 402.2L375.2 404.3L379.5 403.8L378.7 403.2L378.4 400.3L376.4 399.8L373.2 400.3ZM546.9 332.8L551.0 333.6L552.7 332.3L554.2 332.3L554.2 328.8L552.4 328.6L549.8 332.0L547.9 331.8ZM321.8 285.7L323.2 287.7L325.3 289.9L326.1 285.7L324.6 283.5L322.4 283.4ZM549.5 338.3L551.0 340.0L553.6 341.3L554.7 340.7L558.0 341.8L559.1 340.0ZM341.6 385.4L342.0 386.7L343.8 388.6L345.8 388.3L346.2 386.4L344.8 386.0L343.3 383.9L342.4 383.9ZM821.5 219.0L822.3 220.0L822.3 222.7L824.4 222.5L824.7 220.2L824.1 217.7L822.3 218.0ZM719.0 161.9L723.1 161.7L724.3 163.2L726.0 162.1L725.1 160.2L723.8 161.0L722.8 159.2ZM110.8 337.7L112.8 339.5L114.4 337.2L113.5 334.6L112.2 334.8ZM324.3 381.2L326.1 382.7L327.5 382.9L327.8 381.0L327.0 378.7L324.6 379.9ZM242.3 302.0L243.5 304.0L244.4 304.5L245.5 302.3L244.4 300.0L242.8 300.0ZM528.4 385.1L529.6 386.7L532.5 387.4L534.5 386.6L534.2 385.4L530.6 386.2L529.0 384.4ZM568.4 299.3L570.1 301.3L573.0 301.5L571.1 301.2L570.0 299.7L572.5 297.1L571.9 296.4ZM154.4 408.4L156.6 408.2L156.1 405.0L154.7 404.0ZM571.5 321.5L570.8 320.9L569.0 321.2L569.3 323.7L571.0 324.2ZM549.2 346.2L550.2 347.0L552.5 345.5L552.2 344.2L550.5 344.2ZM291.7 238.3L292.5 241.3L293.7 241.8L293.7 238.1ZM83.6 366.3L84.7 367.5L86.4 367.1L86.5 365.8L85.3 364.6ZM617.8 266.4L619.4 262.2L622.1 260.7L620.3 260.1L618.3 263.1ZM439.9 389.9L441.7 389.8L445.9 388.3L445.6 387.8L441.1 388.9ZM715.0 172.8L716.3 173.9L717.5 171.4L715.5 171.3ZM631.6 260.9L634.5 258.9L634.0 257.6L632.5 258.6ZM396.0 404.3L397.3 405.8L397.3 405.8L397.3 403.2L396.0 402.5ZM446.2 422.1L446.3 423.8L447.8 423.6L447.5 421.8ZM526.7 372.8L527.8 373.5L529.3 372.8L528.7 371.5ZM739.3 147.8L740.7 148.8L741.6 147.8L740.2 146.6ZM719.8 167.2L721.7 167.8L721.1 165.1ZM645.8 231.2L647.0 230.3L645.9 227.2ZM514.4 356.7L515.2 355.9L515.6 355.6L514.5 356.3Z" />
                  {" "}
                  <g className="abm-leads">
                    <path className="abm-l" pathLength="1" d="M527.7 359.6 L466 298" />
                    <path className="abm-l" pathLength="1" d="M667.3 230.8 L606 214" />
                    <path className="abm-l" pathLength="1" d="M690.8 206.5 L606 180" />
                    <path className="abm-l" pathLength="1" d="M705.2 196.4 L606 146" />
                    <path className="abm-l" pathLength="1" d="M711.8 169.1 L606 112" />
                    <path className="abm-l" pathLength="1" d="M772.4 130.5 L606 78" />
                    <path className="abm-l" pathLength="1" d="M832.3 243.8 L884 286" />
                  </g>
                  {" "}
                  <g className="abm-pins">
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr0" cx="527.7" cy="359.6" r="8" />
                      <circle className="abm-pd" cx="527.7" cy="359.6" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr1" cx="667.3" cy="230.8" r="8" />
                      <circle className="abm-pd" cx="667.3" cy="230.8" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr2" cx="690.8" cy="206.5" r="8" />
                      <circle className="abm-pd" cx="690.8" cy="206.5" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr3" cx="705.2" cy="196.4" r="8" />
                      <circle className="abm-pd" cx="705.2" cy="196.4" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr4" cx="711.8" cy="169.1" r="8" />
                      <circle className="abm-pd" cx="711.8" cy="169.1" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr5" cx="772.4" cy="130.5" r="8" />
                      <circle className="abm-pd" cx="772.4" cy="130.5" r="3.6" />
                    </g>
                    <g className="abm-p">
                      <circle className="abm-pr abm-pr6" cx="832.3" cy="243.8" r="8" />
                      <circle className="abm-pd" cx="832.3" cy="243.8" r="3.6" />
                    </g>
                  </g>
                  {" "}
                </svg>
                {" "}
                <div className="abm-labs" aria-hidden="true">
                  <span className="abm-t abm-t0 abm-tr" style={{ "left": "43.656%", "top": "39.458%" }}>
                    {"Abu Dhabi"}
                  </span>
                  <span className="abm-t abm-t1 abm-tr" style={{ "left": "58.710%", "top": "26.807%" }}>
                    {"Dubai"}
                  </span>
                  <span className="abm-t abm-t2 abm-tr" style={{ "left": "58.710%", "top": "21.687%" }}>
                    {"Sharjah"}
                  </span>
                  <span className="abm-t abm-t3 abm-tr" style={{ "left": "58.710%", "top": "16.566%" }}>
                    {"Ajman"}
                  </span>
                  <span className="abm-t abm-t4 abm-tr" style={{ "left": "58.710%", "top": "11.446%" }}>
                    {"Umm Al Quwain"}
                  </span>
                  <span className="abm-t abm-t5 abm-tr" style={{ "left": "58.710%", "top": "6.325%" }}>
                    {"Ras Al Khaimah"}
                  </span>
                  <span className="abm-t abm-t6 abm-tl" style={{ "left": "88.602%", "top": "37.651%" }}>
                    {"Fujairah"}
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              <div ref={v.lensRef} aria-hidden="true" style={{ "position": "absolute", "inset": "0", "zIndex": "5", "pointerEvents": "none", "visibility": "hidden", "opacity": "0", "clipPath": "circle(0px at 50% 50%)" }}>
                {" "}
                <div ref={v.lensPicRef} style={{ "position": "absolute", "inset": "0", "opacity": "0" }}>
                  {" "}
                  <div style={{ "position": "absolute", "inset": "0", "overflow": "clip" }}>
                    <img src="/assets/v3/portfolio/portfolio-1.jpg" alt="" style={{ "display": "block", "width": "100%", "height": "100%", "objectFit": "cover", "transformOrigin": "center center", "transform": "translate3d(0, 0, 0) scale(1)" }} />
                  </div>
                  {" "}
                  <div style={{ "position": "absolute", "inset": "0", "background": "#333333", "opacity": v.slideTint }} />
                  {" "}
                  <div ref={v.lensGradRef} style={{ "position": "absolute", "inset": "0", "background": "linear-gradient(180deg, rgba(51,51,51,.5) 0%, rgba(51,51,51,0) 18%, rgba(51,51,51,0) 30%, rgba(51,51,51,.4) 48%, rgba(51,51,51,0) 62%)" }} />
                  {/* The portfolio's own shading, faded in as the zoom completes so the hand-off to the portfolio is seamless. */}
                  <div ref={v.lensPgGradRef} className="pg-grad" style={{ "position": "absolute", "inset": "0", "opacity": 0 }} />
                  {" "}
                </div>
                {" "}
                <svg ref={v.lensMkRef} className="lens-mk" viewBox="0 0 51 57.34" aria-hidden="true" focusable="false">
                  <path d="M19.84,4.42c1.92-1.85,3.75-3.6,4.06-3.89C24.21.24,24.51,0,24.57,0c.1,0,1.83,1.84,6.14,6.52l1.65,1.78v2.1s0,2.1,0,2.1l-7.77,7.73-.53-.58c-2.57-2.84-3.37-3.66-3.41-3.48-.02.1-.02,8.04.01,17.64l.05,17.46-3.04,3.03c-1.67,1.67-3.09,3.04-3.15,3.04-.05,0-1.44-1.38-3.07-3.06-1.64-1.68-4.86-4.98-7.16-7.32L.1,42.69l-.06-4.91C0,35.08-.01,27.05.01,19.93L.05,6.98l2.83-2.78c1.55-1.53,3.08-3.01,3.39-3.28l.57-.51,4.77,4.79c2.62,2.63,4.79,4.79,4.82,4.79s.02-.5-.02-1.1l-.07-1.1L19.84,4.42ZM17.47,8c-.02-.05,1.55-1.62,3.48-3.49,1.93-1.86,3.54-3.39,3.58-3.39.04,0,.2.15.36.34.25.3,3.17,3.47,5.72,6.22l.85.92-3.45,3.44c-1.9,1.9-3.48,3.45-3.51,3.45C24.41,15.49,17.51,8.14,17.47,8H17.47ZM1.74,6.42c.33-.32,1.6-1.55,2.82-2.73l2.22-2.14,5.07,5.16c2.79,2.84,5.73,5.84,6.54,6.67l1.46,1.51-1.37,1.4c-.75.76-1.96,2.02-2.69,2.79l-1.33,1.39L1.13,7.02,1.74,6.42ZM35.9,16.71c4.25-4.23,8.46-8.42,9.35-9.3.9-.88,1.67-1.6,1.72-1.6s.41.26.82.59c.42.32.85.66.97.74l.22.14v6.63s0,6.63,0,6.63l-.84.81c-.46.45-2.15,2.08-3.75,3.62-1.6,1.54-3.82,3.690-4.94,4.78l-2.04,1.98,1.27,1.22c.7.67,2.52,2.42,4.05,3.89l2.77,2.66v6.2s-3.28,3.23-3.28,3.23c-3.5,3.43-7.53,7.3-8.14,7.83l-.37.33-2.12-2.27c-5.23-5.59-6.14-6.57-7.93-8.49l-1.9-2.04v-5.91l3.27-3.32,3.26-3.31-.06-3.67-.05-3.67L35.9,16.71ZM36.52,17.32c3.96-3.96,7.94-7.91,8.84-8.78,1.14-1.13,1.47-1.49,1.73-1.45.15.01.28.17.54.39l.22.2-8.82,8.8-8.81,8.81-.28-.2c-.15-.11-.36-.29-.46-.39C29.31,24.51,29.55,24.26,36.52,17.32H36.52ZM.97,33.84c0-4.68-.03-12.41-.07-17.18l-.06-8.66,2.18,2.19c1.2,1.21,4.17,4.21,6.59,6.68l4.42,4.48-.06,8c-.03,4.41-.06,12.12-.06,17.13v9.12s-2.930-3-2.93-3c-1.61-1.65-4.53-4.63-6.47-6.63l-3.54-3.62V33.84ZM31.06,25.7s3.82-3.9,8.51-8.58l8.54-8.51.05,11.52-.99.97c-3.69,3.61-10.26,9.94-10.33,9.97C36.75,31.1,31.12,25.86,31.06,25.7H31.06ZM24.91,16.36l3.29-3.31,3.29-3.3.03,1.21.03,1.21-3.24,3.24c-1.78,1.79-3.26,3.24-3.3,3.24-.03,0-.06-.51-.08-1.15L24.91,16.36ZM31.02,35.34c-.03-.79-.07-3.02-.07-4.95v-3.5s1.33,1.25,1.33,1.25c.74.7,1.9,1.8,2.58,2.46l1.24,1.19-5.01,5.01L31.02,35.34ZM30.38,38.53c.05,0,1.5-1.38,3.2-3.06,1.71-1.68,3.14-3.05,3.18-3.05.03,0,.74.65,1.58,1.45.84.79,2.55,2.43,3.81,3.63,1.26,1.2,2.3,2.22,2.32,2.25.01.04-2.36,2.44-5.27,5.33l-5.29,5.27-1.42-1.45c-1.57-1.61-4.63-4.8-7.76-8.11l-2.06-2.18,2.78-2.85,2.78-2.86.05,1.94c.03,1.11.1,1.98.15,2.04.06.04.5.44.98.87C29.9,38.18,30.34,38.53,30.38,38.53H30.38ZM22.66,44.15l-.05-2.17-.07-2.18.24.21c.25.22,4.64,4.8,8.28,8.65l2.32,2.45v.57c0,.3-.03,1.27-.07,2.14l-.06,1.59-.89-.92c-.48-.51-2.12-2.26-3.620-3.88-1.51-1.63-3.49-3.75-4.4-4.71L22.66,44.15ZM22.66,44.15" />
                </svg>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section id="portfolio-v6" className="pg" aria-labelledby="pf-v6" aria-roledescription="carousel" ref={v.pgRef} style={{ "position": "relative", "background": "#333333", "color": "#FFFFFF" }}>
            {" "}
            <div className="pg-pin" style={{ "position": "relative", "height": "900px", "overflow": "clip" }}>
              {" "}
              <div style={{ "position": "absolute", "inset": "0", "isolation": "isolate" }}>
                {" "}
                <div style={{ "position": "absolute", "inset": "0", "overflow": "clip", "transform": "translateZ(0)" }}>
                  <img ref={v.pRef0} src="/assets/v3/portfolio/portfolio-1.jpg" alt="Two-storey contemporary villa at dusk with deep cantilevered roofs, dark vertical screens, a sculpted bonsai garden and warm linear lighting along the drive." aria-hidden={v.pt1.hidden} style={{ "display": "block", "width": "100%", "height": "100%", "objectFit": "cover", "transformOrigin": "center center", "backfaceVisibility": "hidden", "transform": "translate3d(0, 0, 0) scale(1)" }} />
                </div>
                {" "}
                <div style={{ "position": "absolute", "inset": "0", "overflow": "clip", "transform": "translateZ(0)" }}>
                  <img ref={v.pRef1} src="/assets/v3/portfolio/portfolio-2.jpg" alt="L-shaped villa arranged around a central pool, with travertine-clad walls, timber screens and a glass water feature." aria-hidden={v.pt2.hidden} style={{ "display": "block", "width": "100%", "height": "100%", "objectFit": "cover", "transformOrigin": "center center", "backfaceVisibility": "hidden", "transform": "translate3d(0, 0, 0) scale(1)", "visibility": "hidden" }} />
                </div>
                {" "}
                <div style={{ "position": "absolute", "inset": "0", "overflow": "clip", "transform": "translateZ(0)" }}>
                  <img ref={v.pRef2} src="/assets/v3/portfolio/portfolio-3.jpg" alt="Two-storey white villa with deep-set glazing, travertine accents, a glass balcony and a planted forecourt in daylight." aria-hidden={v.pt3.hidden} style={{ "display": "block", "width": "100%", "height": "100%", "objectFit": "cover", "transformOrigin": "center center", "backfaceVisibility": "hidden", "transform": "translate3d(0, 0, 0) scale(1)", "visibility": "hidden" }} />
                </div>
                {" "}
                <div style={{ "position": "absolute", "inset": "0", "overflow": "clip", "transform": "translateZ(0)" }}>
                  <img ref={v.pRef3} src="/assets/v3/portfolio/portfolio-4.jpg" alt="Stone-clad villa at dusk with layered cantilevered volumes, double-height glazing and a tall cypress at its centre." aria-hidden={v.pt4.hidden} style={{ "display": "block", "width": "100%", "height": "100%", "objectFit": "cover", "transformOrigin": "center center", "backfaceVisibility": "hidden", "transform": "translate3d(0, 0, 0) scale(1)", "visibility": "hidden" }} />
                </div>
                {" "}
              </div>
              {" "}
              <div aria-hidden="true" style={{ "position": "absolute", "inset": "0", "zIndex": "1", "pointerEvents": "none", "background": "#333333", "opacity": v.slideTint }} />
              {" "}
              <div aria-hidden="true" className="pg-grad" style={{ "position": "absolute", "inset": "0", "zIndex": "1", "pointerEvents": "none" }} />
              {" "}
              <div className="pg-top pg-ui" style={{ "position": "absolute", "left": "clamp(20px, 3.3vw, 48px)", "right": "clamp(20px, 3.3vw, 48px)", "top": "clamp(136px, 11.2vw, 168px)", "zIndex": "3", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "24px", "color": "#FFFFFF" }}>
                {" "}
                <h2 id="pf-v6" className="tag" style={{ "margin": "0", "fontWeight": "400" }}>
                  {"Portfolio"}
                </h2>
                {" "}
                <a className="ul" href="#" style={{ "display": "inline-flex", "alignItems": "center", "gap": "10px", "flex": "none", "whiteSpace": "nowrap", "fontSize": "12px", "lineHeight": "1", "letterSpacing": "-0.02em", "textTransform": "uppercase" }}>
                  <span>
                    {"All Projects"}
                  </span>
                  <svg className="arr" width="14" height="9" viewBox="0 0 16 10" fill="none" aria-hidden="true">
                    <path d="M0 5h14.5M10.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </a>
                {" "}
              </div>
              {" "}
              <div className="pgb" ref={v.pgBRef}>
                {" "}
                <div className="pgb-row pg-ui pg-ui-2">
                  {" "}
                  <div className="pgc-t">
                    {" "}
                    <h3 className={`pgc-h nm ${v.nm1.cls}`} aria-hidden={v.nm1.hidden}>
                      <span className="sr-only">
                        {v.nm1.text}
                      </span>
                      <span aria-hidden="true">
                        {v.nm1.words.map((w, i_w) => (
                          <Fragment key={i_w}>
                          <span className="nmw">
                            {w.chars.map((c, i_c) => (
                              <Fragment key={i_c}>
                              <span className="nmc" style={{ "--i": c.i }}>
                                {c.ch}
                              </span>
                              </Fragment>
                            ))}
                          </span>
                          {w.sp}
                          </Fragment>
                        ))}
                      </span>
                    </h3>
                    {" "}
                    <h3 className={`pgc-h nm ${v.nm2.cls}`} aria-hidden={v.nm2.hidden}>
                      <span className="sr-only">
                        {v.nm2.text}
                      </span>
                      <span aria-hidden="true">
                        {v.nm2.words.map((w, i_w) => (
                          <Fragment key={i_w}>
                          <span className="nmw">
                            {w.chars.map((c, i_c) => (
                              <Fragment key={i_c}>
                              <span className="nmc" style={{ "--i": c.i }}>
                                {c.ch}
                              </span>
                              </Fragment>
                            ))}
                          </span>
                          {w.sp}
                          </Fragment>
                        ))}
                      </span>
                    </h3>
                    {" "}
                    <h3 className={`pgc-h nm ${v.nm3.cls}`} aria-hidden={v.nm3.hidden}>
                      <span className="sr-only">
                        {v.nm3.text}
                      </span>
                      <span aria-hidden="true">
                        {v.nm3.words.map((w, i_w) => (
                          <Fragment key={i_w}>
                          <span className="nmw">
                            {w.chars.map((c, i_c) => (
                              <Fragment key={i_c}>
                              <span className="nmc" style={{ "--i": c.i }}>
                                {c.ch}
                              </span>
                              </Fragment>
                            ))}
                          </span>
                          {w.sp}
                          </Fragment>
                        ))}
                      </span>
                    </h3>
                    {" "}
                    <h3 className={`pgc-h nm ${v.nm4.cls}`} aria-hidden={v.nm4.hidden}>
                      <span className="sr-only">
                        {v.nm4.text}
                      </span>
                      <span aria-hidden="true">
                        {v.nm4.words.map((w, i_w) => (
                          <Fragment key={i_w}>
                          <span className="nmw">
                            {w.chars.map((c, i_c) => (
                              <Fragment key={i_c}>
                              <span className="nmc" style={{ "--i": c.i }}>
                                {c.ch}
                              </span>
                              </Fragment>
                            ))}
                          </span>
                          {w.sp}
                          </Fragment>
                        ))}
                      </span>
                    </h3>
                    {" "}
                  </div>
                  {" "}
                  <a className="rb rb-red pgc-a" href="#" aria-label={v.pgOpenLabel} style={{ "flex": "none" }}>
                    <span className="rb-in">
                      <span>
                        {"Open Project"}
                      </span>
                      <span aria-hidden="true">
                        {"Open Project"}
                      </span>
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
                <div className="pgt pg-ui pg-ui-3" role="tablist" aria-label="Projects" onKeyDown={v.pgKey}>
                  {" "}
                  <button type="button" className={`pgt-i ${v.tab0.cls}`} role="tab" aria-label={v.tab0.name} aria-selected={v.tab0.sel} tabIndex={v.tab0.tab} onClick={v.goT0}>
                    <span className="pgt-bar" aria-hidden="true">
                      <span className="pgt-fill" ref={v.pgtRef0} />
                    </span>
                    <span className="pgt-n">
                      {"01"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className={`pgt-i ${v.tab1.cls}`} role="tab" aria-label={v.tab1.name} aria-selected={v.tab1.sel} tabIndex={v.tab1.tab} onClick={v.goT1}>
                    <span className="pgt-bar" aria-hidden="true">
                      <span className="pgt-fill" ref={v.pgtRef1} />
                    </span>
                    <span className="pgt-n">
                      {"02"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className={`pgt-i ${v.tab2.cls}`} role="tab" aria-label={v.tab2.name} aria-selected={v.tab2.sel} tabIndex={v.tab2.tab} onClick={v.goT2}>
                    <span className="pgt-bar" aria-hidden="true">
                      <span className="pgt-fill" ref={v.pgtRef2} />
                    </span>
                    <span className="pgt-n">
                      {"03"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className={`pgt-i ${v.tab3.cls}`} role="tab" aria-label={v.tab3.name} aria-selected={v.tab3.sel} tabIndex={v.tab3.tab} onClick={v.goT3}>
                    <span className="pgt-bar" aria-hidden="true">
                      <span className="pgt-fill" ref={v.pgtRef3} />
                    </span>
                    <span className="pgt-n">
                      {"04"}
                    </span>
                  </button>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </main>
        {" "}
        <footer className="f8">
          {" "}
          <div className="f8-top">
            {" "}
            <h2 className={`f8-h ${v.ftCls}`} ref={v.ftRef} style={{ "margin": "0", "fontSize": "clamp(80px, 2.8vw, 40px)", "lineHeight": "1.05", "letterSpacing": "-0.03em" }}>
              <span className="sr-only">
                {"Let’s Build Together."}
              </span>
              {v.brFt.map((w, i_w) => (
                <Fragment key={i_w}>
                <span className="brw" aria-hidden="true">
                  {w.chars.map((c, i_c) => (
                    <Fragment key={i_c}>
                    <span className="brc" style={{ "animationDuration": c.du, "animationDelay": c.dl }}>
                      {c.ch}
                    </span>
                    </Fragment>
                  ))}
                </span>
                </Fragment>
              ))}
            </h2>
            {" "}
            <a className="rb rb-red rb-circ" href="#">
              <span className="rb-in">
                <span>
                  {"Start a Project"}
                </span>
                <span aria-hidden="true">
                  {"Start a Project"}
                </span>
              </span>
            </a>
            {" "}
          </div>
          {" "}
          <div className="f8-grid">
            {" "}
            <div>
              {" "}
              <h3 className="f8-h">
                {"Studio"}
              </h3>
              {" "}
              <p className="f8-v" style={{ "display": "block" }}>
                {"Office 1001, SIT Tower,"}
                <br />
                {"Dubai Silicon Oasis, Dubai, UAE"}
              </p>
              {" "}
            </div>
            {" "}
            <div>
              {" "}
              <h3 className="f8-h">
                {"Call"}
              </h3>
              {" "}
              <div className="f8-v">
                {" "}
                <a href="tel:+97143798248">
                  {"+971 4 379 8248"}
                </a>
                {" "}
                <a href="tel:+971564030860">
                  {"+971 56 403 0860"}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div>
              {" "}
              <h3 className="f8-h">
                {"Write"}
              </h3>
              {" "}
              <div className="f8-v">
                {" "}
                <a href="mailto:info@atelierimadsyed.com">
                  {"info@atelierimadsyed.com"}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <nav aria-label="Social media">
              {" "}
              <h3 className="f8-h">
                {"Social"}
              </h3>
              {" "}
              <div className="f8-v f8-soc">
                {" "}
                <a href="#">
                  {"Instagram"}
                </a>
                {" "}
                <a href="#">
                  {"LinkedIn"}
                </a>
                {" "}
                <a href="#">
                  {"Facebook"}
                </a>
                {" "}
                <a href="#">
                  {"YouTube"}
                </a>
                {" "}
              </div>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
          <div className="f8-bar">
            {" "}
            <p style={{ "margin": "0" }}>
              {"© 2026 Atelier Imad Syed."}
            </p>
            {" "}
            <p style={{ "margin": "0" }}>
              {"All rights reserved."}
            </p>
            {" "}
          </div>
          {" "}
        </footer>
        {" "}
      </div>
    );
  }
}
