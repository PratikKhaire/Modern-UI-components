'use client'

import React from "react";

import { motion } from "motion/react"
export const Content = () =>{
    return <>
    <div className=" h-screen w-full bg-neutral-950 flex items-center justify-center" 
    style={{
           // visible repeating dotted texture: small cyan dots tiled across the background
           backgroundImage: `repeating-radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.12) 0 0.5px, transparent 1px 8px)`,
           backgroundSize: '8px 8px'
           
    }}>

                <motion.button 
                 whileHover={{
                    rotateX:25,
                    rotateY:10,
                    boxShadow: "0px 20px 50px rgba(8,112,184,0.7)",
                    y:-5,
                 }} 
                 whileTap={{
                    y:0
                 }}
                 style={{
                    translateZ:100,
                 }}
                 transition={{
                    duration:0.3,
                    ease:'easeInOut'
                 }}
                
                
                
                className=" group relative text-neutral-500 px-12 py-4 rounded-lg bg-black shadow-[0px_1px_2px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset]">
                    Subscribe
                      <span className="absolute left-1/2 -translate-x-1/2 bottom-1 bg-linear-to-r from-transparent via-cyan-500 to-transparent h-px w-36"></span>
                      <span className=" absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 inset-x-0 bottom-px bg-linear-to-r from-transparent via-cyan-500 to-transparent h-1 w-full mx-auto blur-sm"></span>
                </motion.button>

    </div>
    </>;
};