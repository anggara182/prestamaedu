// Rig clock for string-rendered characters (MotionSlide sets globalThis.__rigFrame each frame).
export const useCurrentFrame = () => globalThis.__rigFrame || 0;
