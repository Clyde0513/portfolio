<template>
  <div class="orbital-section" ref="sectionRef">
    <div class="orbital-header">
      <div class="section-label">Quantum Research</div>
      <div class="section-divider"></div>
      <p class="orbital-subtitle">
        Glycine molecular orbital: computed with VQE + cc-pVDZ basis.
        Drag to rotate · scroll to zoom.
      </p>
      <div class="orbital-tabs">
        <button
          v-for="orb in orbitals"
          :key="orb.key"
          class="orb-tab"
          :class="{ active: active === orb.key }"
          @click="switchOrbital(orb.key)"
        >{{ orb.label }}</button>
      </div>
    </div>

    <div class="viewer-wrap">
      <!-- 3Dmol viewport -->
      <div ref="viewerEl" class="viewer-el" />

      <!-- overlay states -->
      <transition name="fade">
        <div v-if="state === 'idle'" class="overlay-idle">
          <button class="load-btn" @click="init">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22">
              <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
            </svg>
            Load orbital
          </button>
        </div>
        <div v-else-if="state === 'loading'" class="overlay-loading">
          <div class="spinner" />
          <span>{{ loadingMsg }}</span>
        </div>
        <div v-else-if="state === 'error'" class="overlay-error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p>{{ errorMsg }}</p>
          <button class="load-btn" @click="init">Retry</button>
        </div>
      </transition>

      <!-- legend always visible once loaded -->
      <div v-if="state === 'ready'" class="orbital-legend">
        <span class="legend-pos">+ phase</span>
        <span class="legend-neg">− phase</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const orbitals = [
  { key: 'homo',  label: 'HOMO',   file: '/assets/gly_homo.cube'   },
  { key: 'homo1', label: 'HOMO−1', file: '/assets/gly_homo_1.cube' },
  { key: 'lumo',  label: 'LUMO',   file: '/assets/gly_lumo.cube'   },
];

const sectionRef = ref(null);
const viewerEl   = ref(null);
const state      = ref('idle');   // idle | loading | ready | error
const loadingMsg = ref('');
const errorMsg   = ref('');
const active     = ref('homo');

let _viewer = null;
let _observer = null;

// ── load cube text from public folder ────────────────────────────────────────
const fetchCube = async (path) => {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
  return res.text();
};

// ── build / rebuild the 3Dmol scene ─────────────────────────────────────────
const buildScene = async (orbKey) => {
  const orb = orbitals.find(o => o.key === orbKey);

  loadingMsg.value = `Fetching ${orb.label} orbital data…`;
  state.value = 'loading';

  let cubeText;
  try {
    cubeText = await fetchCube(orb.file);
  } catch (e) {
    errorMsg.value = `Cube file not found. Place ${orb.file} in public/assets/ and redeploy.`;
    state.value = 'error';
    return;
  }

  loadingMsg.value = 'Rendering…';

  try {
    const $3Dmol = await import('3dmol');

    if (!_viewer) {
      _viewer = $3Dmol.createViewer(viewerEl.value, {
        backgroundColor: 'transparent',
        antialias: true,
      });
    } else {
      _viewer.clear();
      _viewer.stopAnimate();
    }

    // Isosurface lobes (+/-)
    _viewer.addVolumetricData(cubeText, 'cube', {
      isoval:  0.03,
      color:   '#4fc3f7',
      opacity: 0.82,
    });
    _viewer.addVolumetricData(cubeText, 'cube', {
      isoval:  -0.03,
      color:   '#ef5350',
      opacity: 0.82,
    });

    // Atoms
    _viewer.addModel(cubeText, 'cube');
    _viewer.setStyle({}, {
      sphere: { scale: 0.28, colorscheme: 'Jmol' },
      stick:  { radius: 0.12, colorscheme: 'Jmol' },
    });

    _viewer.zoomTo();
    _viewer.spin('y', 0.4);
    _viewer.render();

    state.value = 'ready';
  } catch (e) {
    console.error('3Dmol render error:', e);
    errorMsg.value = 'Rendering failed. Check browser console for details.';
    state.value = 'error';
  }
};

// ── public API ───────────────────────────────────────────────────────────────
const init = () => buildScene(active.value);

const switchOrbital = (key) => {
  if (key === active.value && state.value === 'ready') return;
  active.value = key;
  if (state.value !== 'idle') buildScene(key);
};

// ── auto-init when section scrolls into view ─────────────────────────────────
onMounted(() => {
  _observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      _observer.disconnect();
      init();
    }
  }, { threshold: 0.15 });
  if (sectionRef.value) _observer.observe(sectionRef.value);
});

onUnmounted(() => {
  _observer?.disconnect();
  if (_viewer) {
    _viewer.stopAnimate();
    _viewer = null;
  }
});
</script>

<style scoped>
.orbital-section {
  padding: 3rem 0 2rem;
}

.orbital-subtitle {
  color: var(--text-secondary);
  font-size: 0.88rem;
  margin: 0.5rem 0 1.2rem;
  line-height: 1.5;
}

/* ── orbital selector tabs ── */
.orbital-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.orb-tab {
  padding: 0.3rem 0.9rem;
  border-radius: 20px;
  border: 1px solid var(--card-border);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-family: 'Courier New', monospace;
  cursor: pointer;
  transition: all 0.18s;
}

.orb-tab:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.orb-tab.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #0d2535;
  font-weight: 600;
}

/* ── viewer wrapper ── */
.viewer-wrap {
  position: relative;
  width: 100%;
  height: 420px;
  border-radius: 12px;
  border: 1px solid var(--card-border);
  background: #05141e;
  overflow: hidden;
}

.viewer-el {
  width: 100%;
  height: 100%;
}

/* ── overlay states ── */
.overlay-idle,
.overlay-loading,
.overlay-error {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  background: rgba(5, 20, 30, 0.85);
  color: var(--text-secondary);
  font-size: 0.9rem;
  z-index: 10;
}

.overlay-error {
  color: #ef9a9a;
  text-align: center;
  padding: 1rem 2rem;
}

.overlay-error p {
  max-width: 340px;
  line-height: 1.5;
}

/* ── load / retry button ── */
.load-btn {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.4rem;
  border-radius: 8px;
  border: 1px solid var(--accent);
  background: transparent;
  color: var(--accent);
  font-size: 0.88rem;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
}

.load-btn:hover {
  background: var(--accent);
  color: #0d2535;
}

/* ── spinner ── */
.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid rgba(94, 184, 222, 0.15);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ── legend ── */
.orbital-legend {
  position: absolute;
  bottom: 10px;
  right: 12px;
  display: flex;
  gap: 0.7rem;
  font-size: 0.7rem;
  font-family: 'Courier New', monospace;
  pointer-events: none;
}

.legend-pos {
  color: #4fc3f7;
  background: rgba(79, 195, 247, 0.12);
  padding: 2px 7px;
  border-radius: 4px;
}

.legend-neg {
  color: #ef5350;
  background: rgba(239, 83, 80, 0.12);
  padding: 2px 7px;
  border-radius: 4px;
}

/* ── fade transition ── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to       { opacity: 0; }

/* ── responsive ── */
@media (max-width: 600px) {
  .viewer-wrap { height: 300px; }
}
</style>
