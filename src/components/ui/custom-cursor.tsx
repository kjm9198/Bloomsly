'use client';

import { useEffect } from 'react';

/**
 * Custom Cursor Component
 * Provides a modern, tech-inspired cursor with glow effects
 * Follows cursor position and expands on hover over interactive elements
 */
export function useCustomCursor() {
  useEffect(() => {
    // Only run on desktop (pointer devices)
    if (window.matchMedia('(pointer: fine)').matches) {
      const cursor = document.createElement('div');
      const cursorGlow = document.createElement('div');
      
      // Main cursor dot
      cursor.className = 'custom-cursor-dot';
      cursor.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: linear-gradient(135deg, #6366f1, #a855f7);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: transform 0.15s ease-out, opacity 0.15s ease-out;
        opacity: 0;
      `;
      
      // Glow effect
      cursorGlow.className = 'custom-cursor-glow';
      cursorGlow.style.cssText = `
        position: fixed;
        width: 32px;
        height: 32px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: transform 0.2s ease-out, width 0.2s ease-out, height 0.2s ease-out, opacity 0.2s ease-out;
        opacity: 0;
      `;
      
      document.body.appendChild(cursor);
      document.body.appendChild(cursorGlow);
      
      let mouseX = 0;
      let mouseY = 0;
      let cursorX = 0;
      let cursorY = 0;
      let glowX = 0;
      let glowY = 0;
      
      // Track mouse position
      const onMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
        cursorGlow.style.opacity = '1';
      };
      
      // Smooth cursor follow animation
      const animateCursor = () => {
        // Cursor follows instantly with slight delay
        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;
        
        // Glow follows with more delay (creates trailing effect)
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        
        cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
        cursorGlow.style.transform = `translate(${glowX - 16}px, ${glowY - 16}px)`;
        
        requestAnimationFrame(animateCursor);
      };
      
      // Detect interactive elements
      const onMouseEnter = () => {
        cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px) scale(1.5)`;
        cursorGlow.style.width = '48px';
        cursorGlow.style.height = '48px';
        cursorGlow.style.transform = `translate(${glowX - 24}px, ${glowY - 24}px)`;
      };
      
      const onMouseLeave = () => {
        cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px) scale(1)`;
        cursorGlow.style.width = '32px';
        cursorGlow.style.height = '32px';
        cursorGlow.style.transform = `translate(${glowX - 16}px, ${glowY - 16}px)`;
      };
      
      // Hide default cursor on interactive elements
      const style = document.createElement('style');
      style.textContent = `
        a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer {
          cursor: none !important;
        }
      `;
      document.head.appendChild(style);
      
      // Add event listeners
      document.addEventListener('mousemove', onMouseMove);
      
      // Add hover effect to interactive elements
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
      
      // Start animation loop
      animateCursor();
      
      // Cleanup
      return () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.body.removeChild(cursor);
        document.body.removeChild(cursorGlow);
        document.head.removeChild(style);
        interactiveElements.forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnter);
          el.removeEventListener('mouseleave', onMouseLeave);
        });
      };
    }
  }, []);
}

/**
 * Custom Cursor Provider Component
 * Wrap your app with this to enable custom cursor
 */
export function CustomCursorProvider({ children }: { children: React.ReactNode }) {
  useCustomCursor();
  return <>{children}</>;
}
