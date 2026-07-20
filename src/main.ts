import p5 from 'p5';
import { System } from './system/system.ts';

new p5((p: p5) => {
  let system: System;

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight);
    system = new System(p);
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    system.resize();
  };

  p.mousePressed = () => {
    system.handleClick(p.mouseX, p.mouseY);
  };

  p.draw = () => {
    system.update();
    system.draw();
  };
});
