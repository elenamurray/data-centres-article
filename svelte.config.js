import adapter from '@sveltejs/adapter-static';

export default {
  kit: {
    adapter: adapter({ fallback: '404.html' }),
    paths: {
      base: process.env.GITHUB_ACTIONS ? '/final-project-elena_m_final' : ''
    }
  }
};
