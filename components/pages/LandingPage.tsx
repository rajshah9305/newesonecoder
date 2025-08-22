"use client"

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Sparkles, Zap, Play, Star, Shield, Cpu, Copy, Check } from 'lucide-react'

// A more optimized and performant particle animation component.
const Particles = ({
  className = "",
  quantity = 150,
  staticity = 40,
  ease = 50,
  size = 0.6,
  refresh = false,
  color = "#00ffff",
  vx = 0,
  vy = 0,
}) => {
  const canvasRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const context = useRef(null);
  const circles = useRef([]);
  const mousePosition = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const canvasSize = useRef({ w: 0, h: 0 });
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio : 1;

  const handleMouseMove = useCallback((event) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mousePosition.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

  const resizeCanvas = useCallback(() => {
    if (canvasContainerRef.current && canvasRef.current && context.current) {
      circles.current.length = 0;
      const container = canvasContainerRef.current;
      canvasSize.current.w = container.offsetWidth;
      canvasSize.current.h = container.offsetHeight;
      canvasRef.current.width = canvasSize.current.w * dpr;
      canvasRef.current.height = canvasSize.current.h * dpr;
      canvasRef.current.style.width = `${canvasSize.current.w}px`;
      canvasRef.current.style.height = `${canvasSize.current.h}px`;
      context.current.scale(dpr, dpr);
    }
  }, [dpr]);

  const circleParams = useCallback(() => {
    const x = Math.floor(Math.random() * canvasSize.current.w);
    const y = Math.floor(Math.random() * canvasSize.current.h);
    const translateX = 0;
    const translateY = 0;
    const pSize = Math.floor(Math.random() * 2) + size;
    const alpha = 0;
    const targetAlpha = parseFloat((Math.random() * 0.6 + 0.1).toFixed(1));
    const dx = (Math.random() - 0.5) * 0.2;
    const dy = (Math.random() - 0.5) * 0.2;
    const magnetism = 0.1 + Math.random() * 4;
    return { x, y, translateX, translateY, size: pSize, alpha, targetAlpha, dx, dy, magnetism };
  }, [size]);
  
  const rgb = React.useMemo(() => {
    const hex = color.replace("#", "");
    const hexInt = parseInt(hex, 16);
    return [(hexInt >> 16) & 255, (hexInt >> 8) & 255, hexInt & 255];
  }, [color]);

  const drawCircle = useCallback((circle, update = false) => {
    if (context.current) {
      const { x, y, translateX, translateY, size, alpha } = circle;
      context.current.translate(translateX, translateY);
      context.current.beginPath();
      context.current.arc(x, y, size, 0, 2 * Math.PI);
      context.current.fillStyle = `rgba(${rgb.join(", ")}, ${alpha})`;
      context.current.fill();
      context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!update) {
        circles.current.push(circle);
      }
    }
  }, [dpr, rgb]);

  const clearContext = useCallback(() => {
    context.current?.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
  }, []);

  const drawParticles = useCallback(() => {
    clearContext();
    for (let i = 0; i < quantity; i++) {
      const circle = circleParams();
      drawCircle(circle);
    }
  }, [quantity, circleParams, drawCircle, clearContext]);

  const remapValue = (value, start1, end1, start2, end2) => {
    const remapped = ((value - start1) * (end2 - start2)) / (end1 - start1) + start2;
    return remapped > 0 ? remapped : 0;
  };

  useEffect(() => {
    if (canvasRef.current) {
      context.current = canvasRef.current.getContext("2d");
    }
    resizeCanvas();
    drawParticles();

    let animationFrameId;

    const animate = () => {
      clearContext();
      circles.current.forEach((circle, i) => {
        const edge = [
          circle.x + circle.translateX - circle.size,
          canvasSize.current.w - circle.x - circle.translateX - circle.size,
          circle.y + circle.translateY - circle.size,
          canvasSize.current.h - circle.y - circle.translateY - circle.size,
        ];
        const closestEdge = edge.reduce((a, b) => Math.min(a, b));
        const remapClosestEdge = parseFloat(remapValue(closestEdge, 0, 20, 0, 1).toFixed(2));
        
        if (remapClosestEdge > 1) {
          circle.alpha += 0.02;
          if (circle.alpha > circle.targetAlpha) circle.alpha = circle.targetAlpha;
        } else {
          circle.alpha = circle.targetAlpha * remapClosestEdge;
        }

        circle.x += circle.dx + vx;
        circle.y += circle.dy + vy;
        circle.translateX += (mouse.current.x / (staticity / circle.magnetism) - circle.translateX) / ease;
        circle.translateY += (mouse.current.y / (staticity / circle.magnetism) - circle.translateY) / ease;

        if (
          circle.x < -circle.size ||
          circle.x > canvasSize.current.w + circle.size ||
          circle.y < -circle.size ||
          circle.y > canvasSize.current.h + circle.size
        ) {
          circles.current.splice(i, 1);
          const newCircle = circleParams();
          drawCircle(newCircle);
        } else {
          drawCircle(circle, true);
        }
      });
      animationFrameId = window.requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [ease, staticity, vx, vy, circleParams, drawCircle, drawParticles, handleMouseMove, resizeCanvas, clearContext]);

  useEffect(() => {
    const onMouseMove = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const { w, h } = canvasSize.current;
        const x = mousePosition.current.x - w / 2;
        const y = mousePosition.current.y - h / 2;
        const inside = x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2;
        if (inside) {
          mouse.current.x = x;
          mouse.current.y = y;
        }
      }
    };
    onMouseMove();
  }, [mousePosition.current.x, mousePosition.current.y]);

  useEffect(() => {
    resizeCanvas();
    drawParticles();
  }, [refresh, resizeCanvas, drawParticles]);

  return (
    <div className={className} ref={canvasContainerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
};

// A visually refined code block with syntax highlighting.
const CodeBlock = ({ code, language = "typescript", className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // A fallback for navigator.clipboard
    const textArea = document.createElement("textarea");
    textArea.value = code;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className={`relative bg-gray-900/70 backdrop-blur-xl border border-cyan-500/20 rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/10 ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm font-mono">AI Enhanced</span>
        </div>
        <span className="text-cyan-300 text-sm font-mono">neural-optimizer.ts</span>
        <button
          onClick={handleCopy}
          className="text-cyan-400 hover:text-white transition-colors duration-200"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.div
                key="check"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Check className="w-5 h-5 text-green-400" />
              </motion.div>
            ) : (
              <motion.div
                key="copy"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Copy className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-left">
        <pre className="text-sm leading-relaxed">
          <code className="font-mono">
            <span className="text-purple-400">async</span> <span className="text-blue-400">function</span> <span className="text-green-300">optimizeCodebase</span>(<span className="text-orange-400">files</span>: <span className="text-cyan-400">CodeFile</span>[]) {'{'}
            <br />
            {'  '}<span className="text-gray-500">&#47;&#47; Neural AI analyzes patterns and suggests optimizations</span>
            <br />
            {'  '}<span className="text-purple-400">const</span> analysis = <span className="text-purple-400">await</span> <span className="text-yellow-300">neuralAnalyzer</span>.<span className="text-green-300">process</span>(files);
            <br />
            {'  '}<span className="text-purple-400">return</span> analysis.<span className="text-green-300">optimize</span>({'{'}
            <br />
            {'    '}<span className="text-orange-400">performance</span>: <span className="text-blue-400">true</span>,
            <br />
            {'    '}<span className="text-orange-400">security</span>: <span className="text-red-400">"elite"</span>,
            <br />
            {'    '}<span className="text-orange-400">intelligence</span>: <span className="text-cyan-400">10</span>
            <br />
            {'  '}{'});'}
            <br />
            {'}'}
          </code>
        </pre>
      </div>
    </div>
  );
};

// A more interactive and visually appealing glowing button.
const GlowingButton = ({ children, className = '', variant = 'primary', onClick, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(0, 255, 255, 0.5)" }}
      whileTap={{ scale: 0.95 }}
      className={`relative px-6 py-3 rounded-lg text-lg font-semibold text-white transition-all duration-300 overflow-hidden group ${className}`}
      onClick={onClick}
      {...props}
    >
      <span className={`absolute inset-0 bg-gradient-to-r ${variant === 'primary' ? 'from-cyan-400 via-blue-500 to-purple-600' : 'from-gray-700 via-gray-800 to-black'} opacity-90 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.3),transparent_70%)]" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

interface LandingPageProps {
  onLaunch: () => void;
}

// Main component with improved layout, animations, and visual hierarchy.
const LandingPage: React.FC<LandingPageProps> = ({ onLaunch }) => {
  const codeExample = `async function optimizeCodebase(files: CodeFile[]) {
  // Neural AI analyzes patterns and suggests optimizations
  const analysis = await neuralAnalyzer.process(files);
  return analysis.optimize({
    performance: true,
    security: "elite",
    intelligence: 10
  });
}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        <Particles
          className="absolute inset-0"
          quantity={100}
          color="#00ffff"
          size={0.5}
          staticity={30}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,34,57,0.4),transparent_60%)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        <main className="w-full max-w-7xl mx-auto">
          <section className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6 text-center lg:text-left"
            >
              <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <span className="text-cyan-300 text-sm font-medium">Neural-Powered Analysis</span>
                  </div>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                <span className="block bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                  Elite Code Review
                </span>
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Platform
                </span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Transform your codebase with <span className="text-cyan-400 font-semibold">neural-powered analysis</span>, <span className="text-purple-400 font-semibold">quantum optimization suggestions</span>, and <span className="text-blue-400 font-semibold">real-time intelligence</span>.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <GlowingButton variant="primary" onClick={onLaunch}>
                  <Play className="w-5 h-5" />
                  Launch Neural Review
                </GlowingButton>
                <GlowingButton variant="secondary" onClick={() => window.open('https://github.com/rajshah9305/newcodereviewer', '_blank')}>
                  <Github className="w-5 h-5" />
                  View on GitHub
                </GlowingButton>
              </motion.div>
              
              <motion.div variants={containerVariants} className="grid grid-cols-3 gap-4 pt-8 text-center">
                {[
                  { icon: Zap, value: "99.9%", label: "Accuracy" },
                  { icon: Shield, value: "10x", label: "Faster" },
                  { icon: Star, value: "Elite", label: "Security" }
                ].map((stat, index) => (
                  <motion.div key={index} variants={itemVariants} className="flex flex-col items-center">
                    <stat.icon className="w-7 h-7 mb-2 text-cyan-400" />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Code Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center lg:justify-end"
            >
              <CodeBlock code={codeExample} className="w-full max-w-lg" />
            </motion.div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default LandingPage;

