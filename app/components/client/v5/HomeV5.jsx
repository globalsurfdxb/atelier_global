"use client";
/* eslint-disable */
// GENERATED from the "Homepage v30" design component: markup is a 1:1 translation of its template.
import { Fragment } from "react";
import HomeV5Logic from "./HomeV5Logic";
import "./v5.css";

export default class HomeV5 extends HomeV5Logic {
  render() {
    const v = this.renderVals();
    return (
      <div id="top" className="v5-root" style={{ "width": "100%", "fontFamily": "'Geist', Arial, sans-serif", "color": "#333333", "background": "#FFFFFF", "WebkitFontSmoothing": "antialiased" }}>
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
                <h1 style={{ "margin": "0", "fontWeight": "700", "fontSize": "clamp(44px, 7.4vw, 106px)", "lineHeight": ".9", "letterSpacing": "-0.03em", "textTransform": "uppercase", "color": "#FFFFFF" }}>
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
          <section id="overview-v5" className="tun tun-dk" aria-label="About" ref={v.tunRef} style={{ "position": "relative", "background": "#333333", "color": "#FFFFFF" }}>
            {" "}
            <div className="tun-pin" ref={v.tunPinRef} style={{ "position": "relative", "height": "clamp(640px, 62.5vw, 900px)", "overflow": "clip", "display": "flex", "alignItems": "center", "justifyContent": "center", "perspective": "1200px", "userSelect": "none" }}>
              {" "}
              <div ref={v.tunTitleRef} style={{ "position": "relative", "zIndex": "2", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "48px", "width": "100%", "maxWidth": "1134px", "padding": "0 24px", "textAlign": "center", "pointerEvents": "none", "transform": "scale(1)", "willChange": "transform, opacity" }}>
                {" "}
                <h2 id="ov-v5" className={`tag ${v.ovInCls}`} style={{ "margin": "0", "fontWeight": "400" }}>
                  <span className="sr-only">
                    {"Overview"}
                  </span>
                  {v.brOvTag.map((w, i_w) => (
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
                <p className={`ov-t ${v.ovInCls}`} ref={v.ovParaRef} style={{ "margin": "0", "width": "100%", "maxWidth": "1120px", "textWrap": "balance" }}>
                  <span className="sr-only">
                    {"Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke and innovative spaces."}
                  </span>
                  {v.brOv.map((w, i_w) => (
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
                </p>
                {" "}
                <a className="rb rb-red" href="#" style={{ "pointerEvents": "auto" }}>
                  <span className="rb-in">
                    <span>
                      {"Learn More"}
                    </span>
                    <span aria-hidden="true">
                      {"Learn More"}
                    </span>
                  </span>
                </a>
                {" "}
              </div>
              {" "}
              <div ref={v.tunPromptRef} aria-hidden="true" style={{ "position": "absolute", "left": "50%", "bottom": "32px", "zIndex": "20", "transform": "translateX(-50%)", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "8px", "pointerEvents": "none", "fontSize": "11px", "letterSpacing": ".3em", "textTransform": "uppercase", "color": "rgba(255,255,255,.6)" }}>
                {" "}
                <span>
                  {"Scroll"}
                </span>
                {" "}
                <span className="ov-cue-l" style={{ "display": "block", "width": "1px", "height": "24px", "background": "rgba(255,255,255,.5)" }} />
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
            <h2 className={`f8-h ${v.ftCls}`} ref={v.ftRef} style={{ "margin": "0", "fontWeight": "700", "fontSize": "clamp(38px, 5.6vw, 80px)", "lineHeight": "1.05", "letterSpacing": "-0.01em", "textTransform": "uppercase" }}>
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
