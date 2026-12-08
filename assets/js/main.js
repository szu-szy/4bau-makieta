import { reducedMotion } from './scroll.js';
import { runLoader } from './loader.js';
import { prepareHero, playHero } from './hero.js';
import { initHeader } from './header.js';
import { initDrawer } from './drawer.js';
import { initReveals } from './reveal.js';
import { initWords } from './words.js';
import { initWorks } from './works.js';
import { initProcess } from './process.js';
import { initParallax } from './parallax.js';
import { initCursor } from './cursor.js';
import { initForm } from './form.js';
import { initFormPresets } from './presets.js';

const hero = document.querySelector('[data-hero]');
prepareHero(hero);

initHeader(document.querySelector('[data-header]'));
initDrawer(document.querySelector('[data-drawer]'), document.querySelector('[data-drawer-open]'));
initReveals();
initWorks(document.querySelector('[data-works]'), { pin: !reducedMotion });
initProcess(document.querySelector('[data-process]'), { animate: !reducedMotion });
initForm(document.querySelector('[data-form]'));
initFormPresets(document.querySelector('[data-form]'), { smooth: !reducedMotion });

if (!reducedMotion) {
  initWords(document.querySelector('[data-words]'));
  initParallax(document.querySelectorAll('[data-parallax]'));
  initCursor(document.querySelector('[data-cursor]'));
}

runLoader(hero?.querySelector('.hero__img')).then(() => playHero(hero));
