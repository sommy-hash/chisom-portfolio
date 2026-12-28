<template>
  <div>
    <p class="big">I design it, then I build it with AI.</p>
    <ul>
      <li>
        <h3>Savor</h3>
        <p>For all the food videos I saved and never cooked. Paste one in and it writes out the recipe.</p>
        <a href="https://savor.chisomce.workers.dev/" target="_blank" rel="noopener" data-cursor="Get cooking">Visit Savor</a>
      </li>
      <li>
        <h3>Secret Santa</h3>
        <p>A small app for running a gift exchange with friends. I designed it this December and built it with AI.</p>
        <a href="https://secretsanta.chisomce.com/" target="_blank" rel="noopener" data-cursor="Ho ho ho">Visit Secret Santa</a>
      </li>
      <li>
        <h3>Nexo</h3>
        <p>The landing page started in Figma and was built with Claude.</p>
        <a href="https://chisomce.com/nexo" target="_blank" rel="noopener" data-cursor="Visit site">See Nexo live</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.big { font-size: clamp(1.45rem, 3.4vw, 1.75rem); font-weight: 500; line-height: 1.3; letter-spacing: -.02em; text-wrap: balance; }
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; margin-top: 28px; }
li { display: flex; flex-direction: column; align-items: flex-start; }
h3 { font-size: 1rem; font-weight: 500; }
li p { margin-top: 2px; color: var(--soft); text-wrap: pretty; }
a { margin-top: 8px; padding: 6px 0; text-decoration: underline; text-decoration-color: var(--line); text-decoration-thickness: 1.5px; text-underline-offset: 5px; transition: text-decoration-color .2s; }
a:hover { text-decoration-color: currentColor; }
@media (max-width: 720px) { ul { grid-template-columns: minmax(0, 1fr); gap: 24px; margin-top: 22px; } }
</style>
