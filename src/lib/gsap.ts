import { gsap } from "./gsap/index.js";
import { ScrollTrigger } from "./gsap/ScrollTrigger.js";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };