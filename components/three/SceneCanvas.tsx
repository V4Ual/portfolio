"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";

interface ErrorBoundaryProps {
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface SceneCanvasProps extends Omit<CanvasProps, "children"> {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

/**
 * Reusable React Three Fiber Canvas wrapper with WebGL detection,
 * ErrorBoundary, Suspense, and capped DPR for smooth 60fps performance.
 */
export function SceneCanvas({
  children,
  fallback = null,
  className = "w-full h-full",
  ...props
}: SceneCanvasProps) {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(isWebGLAvailable());
  }, []);

  if (!supported) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className={className}>
        <Canvas
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          {...props}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
