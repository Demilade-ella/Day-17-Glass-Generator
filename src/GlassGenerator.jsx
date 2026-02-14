import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, MousePointer2, Sun, Moon } from 'lucide-react';
import './GlassGenerator.css';

function GlassGenerator() {
    const [theme, setTheme] = useState('dark');
    const [hue, setHue] = useState(220);
    const [copied, setCopied] = useState(false);
    const [config, setConfig] = useState({
        blur: 12,
        opacity: 0.15,
        saturation: 140,
        outline: 0.3
    });

    const lightness = theme === 'dark' ? 85 : 20;
    const textColor = theme === 'dark' ? '#ffffff' : '#000000';

    const glassColor = `hsla(${hue}, 70%, ${lightness}%, ${config.opacity})`;

    const cssString = `backdrop-filter: blur(${config.blur}px) saturate(${config.saturation}%);\nbackground-color: ${glassColor};\nborder: 1px solid rgba(255, 255, 255, ${config.outline});`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(cssString);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

  return (
    <div className="generator-shell">
        <div className="blob-container">
            <motion.div animate={{ x: [0, 150, -150, 0], y: [0, 50, -50, 0], scale: [1, 1.2, 0.8, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="blob pink" />
            <motion.div animate={{ x: [0, -120, 120, 0], y: [0, 100, -100, 0], scale: [1, 0.9, 1.1, 1] }} transition={{ duration: 18, repeat: Infinity, ease:"linear" }} className="blob blue" />
        </div>

        <div className="generator-grid">
            <div className="preview-area">
                <motion.div 
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                    dragElastic={0.2}
                    whileDrag={{ scale: 0.95, cursor: 'grabbing' }}
                    animate={{
                        scale: 1,
                        backgroundColor: glassColor,
                        border: `1px solid hsla(${hue}, 80%, 50%, 0.5)`,
                        color: textColor,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 15 
                    }}
                    style={{
                        backdropFilter: `blur(${config.blur}px) saturate(${config.saturation}%)`,
                        position: 'relative'
                    }}
                    className="glass-card"
                >
                    <div className="card-header">
                        <div className="dot" style={{ background: textColor, opacity: 0.2 }} /> 
                        <div className="dot" style={{ background: textColor, opacity: 0.2 }} /> 
                        <div className="dot" style={{ background: textColor, opacity: 0.2 }} />
                    </div>
                    <h3>Glass UI</h3>
                    <p>Drag me over the colors to see the backdrop-filter in action.</p>
                    <div className="drag-hint" style={{ opacity: 0.6 }}>
                        <MousePointer2 size={14} /> Hold & Drag
                    </div>
                </motion.div>
            </div>

            <div className="controls-panel">
                <h2>Glassmorphism Editor</h2>

                <div className="control-group">
                    <label>UI Theme</label>
                    <div className="theme-toggle">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.05 }} 
                        className={theme === 'dark' ? 'active' : ''} 
                        onClick={() => setTheme('dark')}
                    >
                        <motion.div
                            initial={false}
                            animate={{
                                rotate: theme === 'dark' ? 0 : 45,
                                color: theme === 'dark' ? '#ffffff' : '#666666'
                            }}
                            transition={{ type: "spring", stiffness: 500, damping: 15 }}
                        >
                            <Sun size={14} className='toggle-icon' />
                        </motion.div>
                        <span> Dark Glass </span>
                    </motion.button>
                    <button 
                        className={theme === 'light' ? 'active' : ''} 
                        onClick={() => setTheme('light')}
                    >
                        <motion.div
                            initial={false}
                            animate={{
                                rotate: theme === 'light' ? 0 : -45,
                                color: theme === 'light' ? '#ffffff' : '#666666'
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <Moon size={14} className="toggle-icon" />
                        </motion.div>
                        <span> Light Glass </span>
                    </button>
                    </div>
                </div>
                
                <div className="control-group">
                    <label>Blur ({config.blur}px)</label>
                    <input type="range" min="0" max="40" value={config.blur} onChange={(e) => setConfig({...config, blur: e.target.value})} />
                </div>

                <div className="control-group">
                    <label>Transparency ({config.opacity})</label>
                    <input type="range" min="0" max="1" step="0.01" value={config.opacity} onChange={(e) => setConfig({...config, opacity: e.target.value})} />
                </div>

                <div className="control-group">
                    <label>Saturation ({config.saturation}%)</label>
                    <input type="range" min="50" max="300" value={config.saturation} onChange={(e) => setConfig({...config, saturation: e.target.value})} />
                </div>
                <div className="control-group">
                    <label>Glass Tint (Hue: {hue}°)</label>
                    <input 
                        type="range" 
                        min="0" 
                        max="360" 
                        value={hue} 
                        onChange={(e) => setHue(Number(e.target.value))}
                        className="hue-slider"
                    />
                </div>

                <div className="code-box">
                    <pre><code>{cssString}</code></pre>
                    <button className="copy-btn" onClick={copyToClipboard}>
                    
                    <AnimatePresence mode='wait'>
                        {copied ? (
                            <motion.div
                                key="check"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                            >
                                <Check size={18} color="#1db954" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="copy"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                            >
                                <Copy size={18} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GlassGenerator;